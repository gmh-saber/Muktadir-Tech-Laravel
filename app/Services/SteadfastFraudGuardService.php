<?php

namespace App\Services;

use App\Contracts\FraudGuardInterface;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class SteadfastFraudGuardService implements FraudGuardInterface
{
    private const BASE_URL  = 'https://portal.packzy.com/api/v1';
    private const TIMEOUT   = 12; // fail-open on timeout
    private const CACHE_TTL = 600; // 10 minutes — protects Steadfast's strict fraud search quota

    private string $apiKey;
    private string $secretKey;

    public function __construct(?string $apiKey = null, ?string $secretKey = null)
    {
        $this->apiKey    = trim((string) ($apiKey ?? (setting('steadfast_api_key') ?: config('services.steadfast.api_key', ''))));
        $this->secretKey = trim((string) ($secretKey ?? (setting('steadfast_secret_key') ?: config('services.steadfast.secret_key', ''))));
    }

    /**
     * Query Steadfast's active fraud score endpoint (GET /fraud_check/score/{phone}).
     * Note: Steadfast retired GET /fraud_check/{phone} on 2026-09-27 (returns all zeros).
     */
    public function check(string $phone, bool $fresh = false): ?array
    {
        if ($this->apiKey === '' || $this->secretKey === '') {
            return null;
        }

        $phone = self::normalizePhone($phone);
        if ($phone === '') {
            return null;
        }

        $cacheKey = 'steadfast_fraud_v2_' . md5($this->apiKey . '|' . $phone);
        if (! $fresh) {
            $cached = Cache::get($cacheKey);
            if (is_array($cached)) {
                return $cached;
            }
        }

        try {
            $response = Http::timeout(self::TIMEOUT)
                ->connectTimeout(5)
                ->withHeaders([
                    'Api-Key'      => $this->apiKey,
                    'Secret-Key'   => $this->secretKey,
                    'Accept'       => 'application/json',
                    'Content-Type' => 'application/json',
                ])
                ->get(self::BASE_URL . '/fraud_check/score/' . $phone);

            $status = $response->status();
            $json   = $response->json();

            if ($response->failed()) {
                Log::warning('Steadfast Fraud API error', [
                    'status' => $status,
                    'phone'  => $phone,
                ]);

                if ($status === 429) {
                    $apiMsg = is_array($json) ? ($json['error'] ?? $json['message'] ?? null) : null;
                    return [
                        'error'       => $apiMsg ?: 'Steadfast Fraud API Rate Limit Exceeded. Please try again later.',
                        'http_status' => 429,
                    ];
                }

                // Never retry 401/403 (Steadfast locks keys out for 60m after repeated 401s)
                if ($status === 401 || $status === 403) {
                    return [
                        'error'       => 'Steadfast API authentication failed (HTTP ' . $status . '). Verify your Api-Key and Secret-Key in Courier APIs settings.',
                        'http_status' => 422,
                    ];
                }

                return null;
            }

            if (! is_array($json)) {
                return null;
            }

            if (isset($json['error'])) {
                return [
                    'error'       => (string) $json['error'],
                    'http_status' => 429,
                ];
            }

            if (($json['status'] ?? 0) !== 200) {
                return null;
            }

            $json['_phone'] = $phone;
            Cache::put($cacheKey, $json, self::CACHE_TTL);

            return $json;
        } catch (\Throwable $e) {
            Log::warning('Steadfast Fraud check exception: ' . $e->getMessage());

            return null;
        }
    }

    public static function normalizePhone(string $phone): string
    {
        $digits = preg_replace('/\D+/', '', trim($phone));
        if (! is_string($digits) || $digits === '') {
            return '';
        }

        return (string) preg_replace('/^88(01\d{9})$/', '$1', $digits);
    }

    public static function mapRiskLevel(?string $level): string
    {
        return match (strtolower((string) $level)) {
            'trusted', 'good' => 'safe',
            'new'             => 'unknown',
            'low'             => 'low',
            'caution', 'medium' => 'medium',
            'risky', 'high'   => 'high',
            'danger'          => 'danger',
            default           => 'unknown',
        };
    }

    /**
     * Resolve effective score, risk_level, risk_label, and history presence across
     * both legacy scored responses and Steadfast's ratio/volume-band responses (scoring_disabled: true).
     *
     * @return array{score: ?int, risk_level: string, risk_label: string, raw_level: ?string, has_native_score: bool, no_history: bool, delivery_ratio: ?float, cancellation_ratio: ?float, return_ratio: ?float, total_reports: int, fraud_categories: array, doubtful_reports: bool, volume_band: string, volume_range: string}
     */
    private function resolveAssessment(array $result): array
    {
        $hasNativeScore = isset($result['score']) && is_numeric($result['score']);
        $nativeScore    = $hasNativeScore ? (int) round((float) $result['score']) : null;

        $rawLevel       = isset($result['level']) && is_string($result['level']) && trim($result['level']) !== ''
            ? strtolower(trim($result['level']))
            : null;

        $deliveryRatio     = isset($result['delivery_ratio']) && is_numeric($result['delivery_ratio']) ? (float) $result['delivery_ratio'] : null;
        $cancellationRatio = isset($result['cancellation_ratio']) && is_numeric($result['cancellation_ratio']) ? (float) $result['cancellation_ratio'] : null;
        $returnRatio       = isset($result['return_ratio']) && is_numeric($result['return_ratio']) ? (float) $result['return_ratio'] : null;
        $deliveredCount    = isset($result['delivered_count']) && is_numeric($result['delivered_count']) ? (int) $result['delivered_count'] : null;
        $cancelledCount    = isset($result['cancelled_count']) && is_numeric($result['cancelled_count']) ? (int) $result['cancelled_count'] : null;

        $volumeBand   = trim((string) ($result['volume_band'] ?? ''));
        $volumeRange  = trim((string) ($result['volume_range'] ?? ''));
        $totalReports = (int) ($result['total_reports'] ?? 0);
        $doubtful     = (bool) ($result['doubtful_reports'] ?? false);
        $fraudCats    = is_array($result['fraud_categories'] ?? null) ? array_values($result['fraud_categories']) : [];

        $noHistory = ! $hasNativeScore
            && $rawLevel === null
            && $totalReports === 0
            && $fraudCats === []
            && (
                strtolower($volumeBand) === 'none'
                || $volumeRange === '0'
                || ($deliveryRatio === null && $cancellationRatio === null && $returnRatio === null)
                || ($deliveryRatio === 0.0 && ($cancellationRatio ?? 0.0) === 0.0 && ($returnRatio ?? 0.0) === 0.0 && ($deliveredCount ?? 0) === 0 && ($cancelledCount ?? 0) === 0)
            );

        if ($hasNativeScore) {
            $effectiveScore = $nativeScore;
        } elseif ($noHistory) {
            $effectiveScore = null;
        } else {
            $base = $deliveryRatio ?? ($cancellationRatio !== null ? max(0.0, 100.0 - $cancellationRatio) : 50.0);
            $penalty = min(45.0, ($totalReports * 15.0) + (count($fraudCats) * 15.0));
            $effectiveScore = (int) round(max(0.0, min(100.0, $base - $penalty)));
        }

        if ($rawLevel !== null) {
            $riskLevel = self::mapRiskLevel($rawLevel);
            $riskLabel = match ($rawLevel) {
                'trusted' => 'Trusted',
                'good'    => 'Good',
                'caution' => 'Caution',
                'risky'   => 'Risky',
                'danger'  => 'Danger',
                'new'     => 'Unknown',
                default   => ucfirst($rawLevel),
            };
        } elseif ($noHistory) {
            $riskLevel = 'unknown';
            $riskLabel = 'No History';
        } elseif ($totalReports >= 3 || count($fraudCats) >= 2 || ($effectiveScore ?? 100) < 40) {
            $riskLevel = 'danger';
            $riskLabel = 'Danger';
        } elseif ($totalReports >= 1 || $fraudCats !== [] || ($effectiveScore ?? 100) < 60) {
            $riskLevel = 'high';
            $riskLabel = 'High';
        } elseif (($effectiveScore ?? 100) < 75) {
            $riskLevel = 'medium';
            $riskLabel = 'Medium';
        } elseif (($effectiveScore ?? 100) < 90) {
            $riskLevel = 'low';
            $riskLabel = 'Low';
        } else {
            $riskLevel = 'safe';
            $riskLabel = 'Safe';
        }

        return [
            'score'              => $effectiveScore,
            'risk_level'         => $riskLevel,
            'risk_label'         => $riskLabel,
            'raw_level'          => $rawLevel,
            'has_native_score'   => $hasNativeScore,
            'no_history'         => $noHistory,
            'delivery_ratio'     => $deliveryRatio,
            'cancellation_ratio' => $cancellationRatio,
            'return_ratio'       => $returnRatio,
            'delivered_count'    => $deliveredCount,
            'cancelled_count'    => $cancelledCount,
            'total_reports'      => $totalReports,
            'fraud_categories'   => $fraudCats,
            'doubtful_reports'   => $doubtful,
            'volume_band'        => $volumeBand,
            'volume_range'       => $volumeRange,
        ];
    }

    public function shouldBlock(?array $result): bool
    {
        if (! $result || isset($result['error'])) {
            return false;
        }

        $assessment  = $this->resolveAssessment($result);
        $minScore    = (int) setting('fog_steadfast_min_score', 0);
        $blockLevels = array_filter(array_map(
            fn ($v) => strtolower(trim($v)),
            explode(',', (string) setting('fog_steadfast_block_risk_levels', ''))
        ));

        if ($assessment['score'] !== null && $minScore > 0 && $assessment['score'] < $minScore) {
            return true;
        }

        $rawLevel  = $assessment['raw_level'];
        $riskLevel = $assessment['risk_level'];

        if ($rawLevel !== null && in_array($rawLevel, $blockLevels, true)) {
            return true;
        }

        if ($riskLevel !== 'unknown' && in_array($riskLevel, $blockLevels, true)) {
            return true;
        }

        return false;
    }

    public function blockMessage(?array $result): string
    {
        return 'আপনার ফোন নম্বরটি যাচাই করা সম্ভব হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন। (Low Trust Score)';
    }

    public function isFlagged(?array $result): bool
    {
        if (! $result || isset($result['error'])) {
            return false;
        }

        $assessment = $this->resolveAssessment($result);

        if ($assessment['raw_level'] !== null) {
            return in_array($assessment['raw_level'], ['risky', 'danger'], true);
        }

        return in_array($assessment['risk_level'], ['high', 'danger'], true);
    }

    public function getFlagReason(?array $result): ?string
    {
        if (! $result || ! $this->isFlagged($result)) {
            return null;
        }

        $assessment = $this->resolveAssessment($result);

        if ($assessment['raw_level'] !== null) {
            return 'Steadfast flagged this number as ' . $assessment['raw_level'] . '.';
        }

        $parts = [];
        if ($assessment['delivery_ratio'] !== null) {
            $parts[] = round($assessment['delivery_ratio']) . '% delivery ratio';
        }
        if ($assessment['total_reports'] > 0) {
            $parts[] = $assessment['total_reports'] . ' fraud report(s)';
        }

        $detail = $parts !== [] ? ' (' . implode(', ', $parts) . ')' : '';

        return 'Steadfast flagged this number as ' . $assessment['risk_level'] . ' risk' . $detail . '.';
    }

    public function normalizeForFrontend(?array $result): ?array
    {
        if (! $result || isset($result['error'])) {
            return null;
        }

        $a = $this->resolveAssessment($result);

        $scoreColor = match ($a['risk_level']) {
            'safe'   => 'text-green-600',
            'low'    => 'text-blue-500',
            'medium' => 'text-yellow-500',
            'high', 'danger' => 'text-red-500',
            default  => 'text-gray-500',
        };

        $metrics = $this->buildMetrics($a, $scoreColor);
        $mappedReasons = $this->buildReasons($result, $a);
        $reports = $this->buildReports($a);

        return [
            'provider'           => 'steadfast',
            'risk_level'         => $a['risk_level'],
            'risk_label'         => $a['risk_label'],
            'raw_level'          => $a['raw_level'] ?? $a['risk_level'],
            'score'              => $a['score'],
            'scoring_disabled'   => (bool) ($result['scoring_disabled'] ?? false),
            'delivery_ratio'     => $a['delivery_ratio'],
            'cancellation_ratio' => $a['cancellation_ratio'],
            'return_ratio'       => $a['return_ratio'],
            'volume_band'        => $a['volume_band'] !== '' ? $a['volume_band'] : null,
            'volume_range'       => $a['volume_range'] !== '' ? $a['volume_range'] : null,
            'metrics'            => $metrics,
            'steadfast_reasons'  => $mappedReasons,
            'reports'            => $reports,
        ];
    }

    /**
     * Build display metrics prioritizing native score when available, or delivery ratios +
     * parcel volume when Steadfast returns scoring_disabled: true.
     */
    private function buildMetrics(array $a, string $scoreColor): array
    {
        if ($a['has_native_score']) {
            return [
                [
                    'label' => 'Trust Score',
                    'value' => $a['score'] . '/100',
                    'color' => $scoreColor,
                ],
                [
                    'label' => 'Trust Level',
                    'value' => $a['risk_label'],
                    'color' => $scoreColor,
                ],
            ];
        }

        if ($a['no_history']) {
            return [
                [
                    'label' => 'Delivery Ratio',
                    'value' => 'No History',
                    'color' => 'text-gray-500',
                ],
                [
                    'label' => 'Trust Level',
                    'value' => $a['risk_label'],
                    'color' => 'text-gray-500',
                ],
            ];
        }

        $ratioStr = $a['delivery_ratio'] !== null
            ? rtrim(rtrim(number_format($a['delivery_ratio'], 1), '0'), '.') . '%'
            : 'N/A';

        $cancelVal = $a['cancellation_ratio'] !== null
            ? rtrim(rtrim(number_format($a['cancellation_ratio'], 1), '0'), '.') . '%'
            : '0%';
        $returnVal = $a['return_ratio'] !== null
            ? rtrim(rtrim(number_format($a['return_ratio'], 1), '0'), '.') . '%'
            : '0%';

        $volumeText = $a['volume_band'] !== '' ? ucfirst(str_replace('_', ' ', $a['volume_band'])) : 'Unknown';
        if ($a['volume_range'] !== '') {
            $volumeText .= ' (~' . $a['volume_range'] . ')';
        } elseif ($a['delivered_count'] !== null || $a['cancelled_count'] !== null) {
            $tot = ($a['delivered_count'] ?? 0) + ($a['cancelled_count'] ?? 0);
            $volumeText = (string) $tot . ' parcels';
        }

        return [
            [
                'label' => 'Delivery Ratio',
                'value' => $ratioStr,
                'color' => $scoreColor,
            ],
            [
                'label' => 'Cancel / Return',
                'value' => $cancelVal . ' / ' . $returnVal,
                'color' => (($a['cancellation_ratio'] ?? 0) + ($a['return_ratio'] ?? 0)) > 25 ? 'text-red-500' : 'text-gray-700',
            ],
            [
                'label' => 'Parcel Volume',
                'value' => $volumeText,
                'color' => 'text-gray-800',
            ],
            [
                'label' => 'Fraud Reports',
                'value' => (string) max($a['total_reports'], count($a['fraud_categories'])),
                'color' => ($a['total_reports'] > 0 || $a['fraud_categories'] !== []) ? 'text-red-500' : 'text-green-600',
            ],
        ];
    }

    private function buildReasons(array $result, array $a): array
    {
        $reasonMap = [
            'history_long'   => 'Long delivery history',
            'history_some'   => 'A fair delivery history',
            'history_little' => 'Little delivery history',
            'history_none'   => 'No delivery history',
            'ratio_high'     => 'Receives most parcels (80%+)',
            'ratio_good'     => 'Good delivery ratio',
            'ratio_fair'     => 'Fair delivery ratio',
            'ratio_poor'     => 'Poor delivery ratio',
            'reports_none'   => 'No fraud reports',
            'reports_few'    => 'Few fraud reports',
            'reports_some'   => 'Some fraud reports',
            'reports_many'   => 'Many fraud reports',
        ];

        $mappedReasons = [];
        foreach (($result['reasons'] ?? []) as $reason) {
            $mappedReasons[] = [
                'key'   => $reason,
                'label' => $reasonMap[$reason] ?? str_replace('_', ' ', ucfirst((string) $reason)),
            ];
        }

        if ($mappedReasons !== []) {
            return $mappedReasons;
        }

        if ($a['no_history']) {
            return [
                ['key' => 'history_none', 'label' => 'No parcel history found on Steadfast'],
            ];
        }

        if ($a['delivery_ratio'] !== null) {
            $ratioKey = match (true) {
                $a['delivery_ratio'] >= 80 => 'ratio_high',
                $a['delivery_ratio'] >= 65 => 'ratio_good',
                $a['delivery_ratio'] >= 50 => 'ratio_fair',
                default                    => 'ratio_poor',
            };
            $mappedReasons[] = [
                'key'   => $ratioKey,
                'label' => rtrim(rtrim(number_format($a['delivery_ratio'], 1), '0'), '.') . '% delivery ratio ('
                    . rtrim(rtrim(number_format($a['cancellation_ratio'] ?? 0, 1), '0'), '.') . '% cancelled, '
                    . rtrim(rtrim(number_format($a['return_ratio'] ?? 0, 1), '0'), '.') . '% returned)',
            ];
        }

        if ($a['volume_band'] !== '') {
            $bandLower = strtolower($a['volume_band']);
            $bandKey = match ($bandLower) {
                'high', 'very_high' => 'history_long',
                'medium'            => 'history_some',
                'low'               => 'history_little',
                default             => 'history_none',
            };
            $bandLabel = ucfirst(str_replace('_', ' ', $a['volume_band'])) . ' parcel volume';
            if ($a['volume_range'] !== '') {
                $bandLabel .= ' (~' . $a['volume_range'] . ' parcels on Steadfast)';
            }
            $mappedReasons[] = [
                'key'   => $bandKey,
                'label' => $bandLabel,
            ];
        }

        if ($a['total_reports'] === 0 && $a['fraud_categories'] === []) {
            $mappedReasons[] = ['key' => 'reports_none', 'label' => 'No merchant fraud reports on Steadfast'];
        } else {
            $repKey = $a['total_reports'] >= 3 ? 'reports_many' : ($a['total_reports'] >= 2 ? 'reports_some' : 'reports_few');
            $mappedReasons[] = [
                'key'   => $repKey,
                'label' => max($a['total_reports'], count($a['fraud_categories'])) . ' merchant fraud flag(s) reported',
            ];
        }

        return $mappedReasons;
    }

    private function buildReports(array $a): array
    {
        $reports = [];

        if ($a['total_reports'] > 0) {
            $reports[] = [
                'details'     => "Has {$a['total_reports']} fraud report(s) on record",
                'courierName' => 'Steadfast API',
            ];
        }

        foreach ($a['fraud_categories'] as $cat) {
            $label = is_string($cat) ? $cat : json_encode($cat);
            if ($label !== '' && $label !== false) {
                $reports[] = [
                    'details'     => 'Flagged category: ' . ucfirst(str_replace('_', ' ', $label)),
                    'courierName' => 'Steadfast API',
                ];
            }
        }

        if ($a['doubtful_reports']) {
            $reports[] = [
                'details'     => 'Has doubtful reports (possibly from competitors)',
                'courierName' => 'Steadfast API',
            ];
        }

        return $reports;
    }
}
