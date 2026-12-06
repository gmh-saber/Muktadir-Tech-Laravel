<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        if (file_exists(dirname(__DIR__) . '/bootstrap/cache/config.php')) {
            throw new \RuntimeException(
                'Refusing to run tests while bootstrap/cache/config.php exists (cached config overrides phpunit.xml DB settings). Run `php artisan config:clear` or `composer test` first.'
            );
        }

        parent::setUp();
    }
}
