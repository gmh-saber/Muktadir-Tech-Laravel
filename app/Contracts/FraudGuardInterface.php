<?php

namespace App\Contracts;

interface FraudGuardInterface
{
    /**
     * Check fraud status for a given phone number.
     */
    public function check(string $phone): ?array;

    /**
     * Determine if the order should be blocked based on the result.
     */
    public function shouldBlock(?array $result): bool;

    /**
     * Generate a localized block message to show to the user.
     */
    public function blockMessage(?array $result): string;

    /**
     * Determine if the order should fail-open but be flagged in the admin panel.
     */
    public function isFlagged(?array $result): bool;

    /**
     * Get the reason why the order was flagged.
     */
    public function getFlagReason(?array $result): ?string;

    /**
     * Normalize the provider-specific API response into a standard format for the frontend.
     */
    public function normalizeForFrontend(?array $result): ?array;
}
