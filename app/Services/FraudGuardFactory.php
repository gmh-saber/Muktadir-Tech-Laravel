<?php

namespace App\Services;

use App\Contracts\FraudGuardInterface;

class FraudGuardFactory
{
    public static function activeProvider(): string
    {
        return setting('fog_provider', 'bdcourier') === 'steadfast' ? 'steadfast' : 'bdcourier';
    }

    public static function make(?string $provider = null): FraudGuardInterface
    {
        $provider ??= self::activeProvider();

        if ($provider === 'steadfast') {
            return new SteadfastFraudGuardService();
        }

        return new BdCourierService();
    }

    public static function isEnabled(?string $provider = null): bool
    {
        $provider ??= self::activeProvider();

        return (string) setting("fog_{$provider}_enabled", '0') === '1';
    }

    public static function isAutoCheckEnabled(?string $provider = null): bool
    {
        $provider ??= self::activeProvider();

        return self::isEnabled($provider)
            && (string) setting("fog_{$provider}_auto_check_checkout", '0') === '1';
    }

    public static function isConfigured(?string $provider = null): bool
    {
        $provider ??= self::activeProvider();

        if ($provider === 'steadfast') {
            $apiKey    = trim((string) (setting('steadfast_api_key') ?: config('services.steadfast.api_key', '')));
            $secretKey = trim((string) (setting('steadfast_secret_key') ?: config('services.steadfast.secret_key', '')));

            return $apiKey !== '' && $secretKey !== '';
        }

        return ! empty(setting('fog_bdcourier_api_key', ''));
    }

    /**
     * Evaluate a customer phone during checkout/quick-order/landing-page order creation.
     * Fails open when disabled or unreachable.
     *
     * @return array{blocked: bool, message: ?string, flagged: bool, reason: ?string}
     */
    public static function evaluateCheckoutPhone(?string $phone): array
    {
        if (empty($phone) || ! self::isAutoCheckEnabled()) {
            return [
                'blocked' => false,
                'message' => null,
                'flagged' => false,
                'reason'  => null,
            ];
        }

        $guard  = self::make();
        $result = $guard->check($phone);

        if ($result && $guard->shouldBlock($result)) {
            return [
                'blocked' => true,
                'message' => $guard->blockMessage($result),
                'flagged' => false,
                'reason'  => null,
            ];
        }

        if ($result && $guard->isFlagged($result)) {
            return [
                'blocked' => false,
                'message' => null,
                'flagged' => true,
                'reason'  => $guard->getFlagReason($result),
            ];
        }

        return [
            'blocked' => false,
            'message' => null,
            'flagged' => false,
            'reason'  => null,
        ];
    }
}
