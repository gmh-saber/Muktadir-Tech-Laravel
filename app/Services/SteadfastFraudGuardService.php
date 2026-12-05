<?php

namespace App\Services;

use App\Contracts\FraudGuardInterface;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class SteadfastFraudGuardService implements FraudGuardInterface
{
    private const BASE_URL = 'https://portal.packzy.com/api/v1';
    private const TIMEOUT  = 12; // fail-open on timeout

    private string $apiKey;
    private string $secretKey;

    public function __construct(?string $apiKey = null, ?string $secretKey = null)
    {
        $this->apiKey    = $apiKey ?? (setting('steadfast_api_key') ?: config('services.steadfast.api_key', ''));
        $this->secretKey = $secretKey ?? (setting('steadfast_secret_key') ?: config('services.steadfast.secret_key', ''));
    }

    public function check(string $phone): ?array
    {
        if (empty($this->apiKey) || empty($this->secretKey)) {
            return null;
        }

        $phone = preg_replace('/^(?:\+?88)/', '', trim($phone));

        try {
            $response = Http::timeout(self::TIMEOUT)
                ->connectTimeout(5)
                ->withHeaders([
                    'Api-Key'      => $this->apiKey,
                    'Secret-Key'   => $this->secretKey,
                    'Content-Type' => 'application/json',
                ])
                ->get(self::BASE_URL . '/fraud_check/score/' . $phone);

            if ($response->failed()) {
                Log::warning('Steadfast Fraud API error', [
                    'status' => $response->status(),
                    'phone'  => $phone,
                ]);

                if ($response->status() === 429) {
                    return ['error' => 'Steadfast API Rate Limit Exceeded. Please try again later.'];
                }

                return null;
            }

            $json = $response->json();

            if (! is_array($json) || ($json['status'] ?? 0) !== 200) {
                return null;
            }

            $json['_phone'] = $phone;

            return $json;
        } catch (\Throwable $e) {
            Log::warning('Steadfast Fraud check exception: ' . $e->getMessage());

            return null;
        }
    }

    public static function mapRiskLevel(?string $level): string
    {
        return match (strtolower((string) $level)) {
            'trusted', 'good', 'new' => 'safe',
            'caution' => 'medium',
            'risky'   => 'high',
            'danger'  => 'danger',
            default   => 'safe',
        };
    }

    public function shouldBlock(?array $result): bool
    {
        if (! $result || isset($result['error'])) {
            return false;
        }

        $minScore = (int) setting('fog_steadfast_min_score', 0);
        $blockLevelsStr = (string) setting('fog_steadfast_block_risk_levels', '');
        $blockLevels = array_filter(array_map(fn ($v) => strtolower(trim($v)), explode(',', $blockLevelsStr)));

        $score = $result['score'] ?? null;
        $rawLevel = isset($result['level']) ? strtolower((string) $result['level']) : null;

        if ($score !== null && $minScore > 0 && (float) $score < $minScore) {
            return true;
        }

        if ($rawLevel) {
            $normalizedLevel = self::mapRiskLevel($rawLevel);
            if (in_array($rawLevel, $blockLevels, true) || in_array($normalizedLevel, $blockLevels, true)) {
                return true;
            }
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

        $level = strtolower((string) ($result['level'] ?? ''));

        return in_array($level, ['risky', 'danger'], true);
    }

    public function getFlagReason(?array $result): ?string
    {
        if (! $this->isFlagged($result)) {
            return null;
        }

        return 'Steadfast flagged this number as ' . ($result['level'] ?? 'high risk') . '.';
    }

    public function normalizeForFrontend(?array $result): ?array
    {
        if (! $result) {
            return null;
        }

        $score    = $result['score'] ?? null;
        $level    = (string) ($result['level'] ?? 'new');
        $doubtful = (bool) ($result['doubtful_reports'] ?? false);

        $riskLevel = self::mapRiskLevel($level);

        $riskLabel = match (strtolower($level)) {
            'trusted' => 'Trusted',
            'good'    => 'Good',
            'caution' => 'Caution',
            'risky'   => 'Risky',
            'danger'  => 'Danger',
            'new'     => 'Unknown',
            default   => ucfirst($level),
        };

        $scoreValue = $score !== null ? $score . '/100' : 'N/A';

        $scoreColor = 'text-gray-500';
        if ($score !== null) {
            if ($score >= 80) {
                $scoreColor = 'text-green-600';
            } elseif ($score >= 60) {
                $scoreColor = 'text-blue-500';
            } elseif ($score >= 40) {
                $scoreColor = 'text-yellow-500';
            } else {
                $scoreColor = 'text-red-500';
            }
        }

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

        $reports = [];
        $totalReports = (int) ($result['total_reports'] ?? 0);
        if ($totalReports > 0) {
            $reports[] = [
                'details'     => "Has {$totalReports} fraud report(s) on record",
                'courierName' => 'Steadfast API',
            ];
        }

        if ($doubtful) {
            $reports[] = [
                'details'     => 'Has doubtful reports (possibly from competitors)',
                'courierName' => 'Steadfast API',
            ];
        }

        return [
            'provider'          => 'steadfast',
            'risk_level'        => $riskLevel,
            'risk_label'        => $riskLabel,
            'raw_level'         => $level,
            'score'             => $score,
            'metrics'           => [
                [
                    'label' => 'Trust Score',
                    'value' => $scoreValue,
                    'color' => $scoreColor,
                ],
                [
                    'label' => 'Trust Level',
                    'value' => $riskLabel,
                    'color' => $scoreColor,
                ],
            ],
            'steadfast_reasons' => $mappedReasons,
            'reports'           => $reports,
        ];
    }
}
