<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use App\Services\BdCourierService;
use App\Services\FraudGuardFactory;
use App\Services\SteadfastFraudGuardService;
use App\Services\TelegramService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class FraudGuardAndTelegramTest extends TestCase
{
    use RefreshDatabase;

    private Product $product;

    protected function setUp(): void
    {
        parent::setUp();

        $category = Category::create([
            'name' => 'Test Category',
            'slug' => 'test-category',
        ]);

        $this->product = Product::create([
            'category_id'    => $category->id,
            'name'           => 'Test Product',
            'slug'           => 'test-product',
            'regular_price'  => 1200,
            'stock_quantity' => 20,
            'is_published'   => true,
        ]);
    }

    private function actingAsAdmin(): static
    {
        return $this->actingAs(User::factory()->create(['role' => 'admin']));
    }

    #[Test]
    public function telegram_service_sanitizes_localhost_inline_keyboard_urls(): void
    {
        Setting::put('telegram_bot_token', 'test-bot-token');
        Setting::put('telegram_chat_id', '123456');

        Http::fake([
            'api.telegram.org/*' => Http::response(['ok' => true, 'result' => ['message_id' => 42]], 200),
        ]);

        $res = TelegramService::sendMessage('<b>Hello</b>', [[
            ['text' => 'Local Order', 'url' => 'http://127.0.0.1:8000/admin/orders/1'],
            ['text' => 'Dev Order', 'url' => 'http://localhost:8000/admin/orders/1'],
            ['text' => 'Prod Order', 'url' => 'https://shop.example.com/admin/orders/1'],
        ]]);

        $this->assertTrue($res['success']);

        Http::assertSent(function ($request) {
            $markup = json_decode((string) $request['reply_markup'], true);
            $buttons = $markup['inline_keyboard'][0] ?? [];

            return ($buttons[0]['url'] ?? null) === 'https://example.com'
                && ($buttons[1]['url'] ?? null) === 'https://example.com'
                && ($buttons[2]['url'] ?? null) === 'https://shop.example.com/admin/orders/1';
        });
    }

    #[Test]
    public function fraud_guard_factory_resolves_provider_and_normalizes_bdcourier(): void
    {
        $this->assertSame('bdcourier', FraudGuardFactory::activeProvider());
        $this->assertInstanceOf(BdCourierService::class, FraudGuardFactory::make());

        Setting::put('fog_provider', 'steadfast');
        $this->assertSame('steadfast', FraudGuardFactory::activeProvider());
        $this->assertInstanceOf(SteadfastFraudGuardService::class, FraudGuardFactory::make());

        Setting::put('fog_bdcourier_api_key', 'bdc-test-key');
        Http::fake([
            'api.bdcourier.com/*' => Http::response([
                'status'       => 'success',
                'risk_verdict' => ['level' => 'safe', 'label' => 'Safe', 'action' => 'Proceed'],
                'data'         => [
                    'summary'   => [
                        'total_parcel'     => 10,
                        'success_parcel'   => 9,
                        'cancelled_parcel' => 1,
                        'success_ratio'    => 90,
                    ],
                    'steadfast' => [
                        'name'             => 'Steadfast',
                        'total_parcel'     => 10,
                        'success_parcel'   => 9,
                        'cancelled_parcel' => 1,
                        'success_ratio'    => 90,
                    ],
                ],
                'reports'      => [],
            ], 200),
        ]);

        $bd = FraudGuardFactory::make('bdcourier');
        $raw = $bd->check('01711223344');
        $normalized = $bd->normalizeForFrontend($raw);

        $this->assertSame('bdcourier', $normalized['provider']);
        $this->assertSame('safe', $normalized['risk_level']);
        $this->assertSame('90%', $normalized['metrics'][0]['value']);
        $this->assertArrayHasKey('data', $normalized);
        $this->assertSame(10, $normalized['data']['summary']['total_parcel']);
    }

    #[Test]
    public function steadfast_fraud_guard_checks_normalizes_and_handles_rate_limit(): void
    {
        Setting::put('steadfast_api_key', 'sf-key');
        Setting::put('steadfast_secret_key', 'sf-secret');

        Http::fake([
            'portal.packzy.com/api/v1/fraud_check/score/01711223344' => Http::response([
                'status'           => 200,
                'score'            => 88,
                'level'            => 'good',
                'reasons'          => ['history_long', 'ratio_high', 'reports_none'],
                'total_reports'    => 0,
                'doubtful_reports' => false,
            ], 200),
            'portal.packzy.com/api/v1/fraud_check/score/01811223344' => Http::response([], 429),
        ]);

        $service = new SteadfastFraudGuardService();

        $good = $service->check('01711223344');
        $norm = $service->normalizeForFrontend($good);

        $this->assertSame('steadfast', $norm['provider']);
        $this->assertSame('safe', $norm['risk_level']);
        $this->assertSame('Good', $norm['risk_label']);
        $this->assertSame('88/100', $norm['metrics'][0]['value']);
        $this->assertCount(3, $norm['steadfast_reasons']);
        $this->assertSame('Long delivery history', $norm['steadfast_reasons'][0]['label']);

        $rateLimited = $service->check('01811223344');
        $this->assertArrayHasKey('error', $rateLimited);
        $this->assertFalse($service->shouldBlock($rateLimited));
        $this->assertFalse($service->isFlagged($rateLimited));
    }

    #[Test]
    public function checkout_flags_risky_steadfast_order_fail_open_when_not_blocked(): void
    {
        Setting::put('fog_enabled', '1');
        Setting::put('fog_provider', 'steadfast');
        Setting::put('fog_steadfast_enabled', '1');
        Setting::put('fog_steadfast_auto_check_checkout', '1');
        Setting::put('fog_steadfast_min_score', '0');
        Setting::put('fog_steadfast_block_risk_levels', 'danger');
        Setting::put('steadfast_api_key', 'sf-key');
        Setting::put('steadfast_secret_key', 'sf-secret');

        Http::fake([
            'portal.packzy.com/api/v1/fraud_check/score/*' => Http::response([
                'status'        => 200,
                'score'         => 35,
                'level'         => 'risky',
                'reasons'       => ['ratio_poor', 'reports_few'],
                'total_reports' => 1,
            ], 200),
        ]);

        $this->post('/cart/add', [
            'product_id' => $this->product->id,
            'qty'        => 1,
        ]);

        $response = $this->post('/checkout', [
            'customer_name'    => 'Risky Buyer',
            'customer_phone'   => '01711223344',
            'shipping_address' => '123 Dhaka Road',
            'city'             => 'Dhaka',
            'shipping_zone'    => 'inside_dhaka',
            'payment_method'   => 'cod',
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $order = Order::latest('id')->firstOrFail();
        $this->assertTrue($order->is_fraud_flagged);
        $this->assertSame('Steadfast flagged this number as risky.', $order->fraud_flag_reason);
    }

    #[Test]
    public function checkout_blocks_order_when_steadfast_risk_level_or_min_score_triggers(): void
    {
        Setting::put('fog_enabled', '1');
        Setting::put('fog_provider', 'steadfast');
        Setting::put('fog_steadfast_enabled', '1');
        Setting::put('fog_steadfast_auto_check_checkout', '1');
        Setting::put('fog_steadfast_min_score', '50');
        Setting::put('fog_steadfast_block_risk_levels', 'danger,high');
        Setting::put('steadfast_api_key', 'sf-key');
        Setting::put('steadfast_secret_key', 'sf-secret');

        Http::fake([
            'portal.packzy.com/api/v1/fraud_check/score/*' => Http::response([
                'status'  => 200,
                'score'   => 65,
                'level'   => 'risky',
                'reasons' => ['ratio_fair'],
            ], 200),
        ]);

        $this->post('/cart/add', [
            'product_id' => $this->product->id,
            'qty'        => 1,
        ]);

        $response = $this->post('/checkout', [
            'customer_name'    => 'Blocked Buyer',
            'customer_phone'   => '01711223344',
            'shipping_address' => '123 Dhaka Road',
            'city'             => 'Dhaka',
            'shipping_zone'    => 'inside_dhaka',
            'payment_method'   => 'cod',
        ]);

        $response->assertSessionHasErrors('customer_phone');
        $this->assertDatabaseCount('orders', 0);
    }

    #[Test]
    public function quick_order_persists_steadfast_fraud_flag_fail_open(): void
    {
        Setting::put('fog_enabled', '1');
        Setting::put('fog_provider', 'steadfast');
        Setting::put('fog_steadfast_enabled', '1');
        Setting::put('fog_steadfast_auto_check_checkout', '1');
        Setting::put('fog_steadfast_min_score', '0');
        Setting::put('fog_steadfast_block_risk_levels', '');
        Setting::put('steadfast_api_key', 'sf-key');
        Setting::put('steadfast_secret_key', 'sf-secret');

        Http::fake([
            'portal.packzy.com/api/v1/fraud_check/score/*' => Http::response([
                'status'  => 200,
                'score'   => 20,
                'level'   => 'danger',
                'reasons' => ['reports_many'],
            ], 200),
        ]);

        $response = $this->postJson('/quick-order', [
            'product_id'       => $this->product->id,
            'qty'              => 1,
            'customer_name'    => 'Quick Buyer',
            'customer_phone'   => '01711223344',
            'shipping_address' => '45 Mirpur',
            'shipping_zone'    => 'inside_dhaka',
        ]);

        $response->assertOk()->assertJsonStructure(['redirect']);

        $order = Order::latest('id')->firstOrFail();
        $this->assertTrue($order->is_fraud_flagged);
        $this->assertSame('Steadfast flagged this number as danger.', $order->fraud_flag_reason);
    }

    #[Test]
    public function admin_can_save_provider_settings_and_run_fraud_checks(): void
    {
        $this->actingAsAdmin()
            ->put('/admin/settings/fake_order_guard', [
                'fog_enabled'                       => true,
                'fog_provider'                      => 'steadfast',
                'fog_ip_block_enabled'              => true,
                'fog_device_block_enabled'          => true,
                'fog_phone_block_enabled'           => true,
                'fog_fake_number_block_enabled'     => true,
                'fog_auto_block_ip_on_cancel'       => false,
                'fog_steadfast_enabled'             => true,
                'fog_steadfast_auto_check_checkout' => true,
                'fog_steadfast_min_score'           => 40,
                'fog_steadfast_block_risk_levels'   => 'danger,high',
            ])
            ->assertRedirect();

        $this->assertSame('steadfast', Setting::get('fog_provider'));
        $this->assertSame('1', Setting::get('fog_steadfast_enabled'));
        $this->assertSame('40', Setting::get('fog_steadfast_min_score'));

        Setting::put('steadfast_api_key', 'sf-key');
        Setting::put('steadfast_secret_key', 'sf-secret');

        Http::fake([
            'portal.packzy.com/api/v1/fraud_check/score/*' => Http::response([
                'status'  => 200,
                'score'   => 92,
                'level'   => 'trusted',
                'reasons' => ['history_long', 'ratio_high', 'reports_none'],
            ], 200),
        ]);

        $this->actingAsAdmin()
            ->postJson('/admin/fake-order-guard/check-phone', ['phone' => '01711223344'])
            ->assertOk()
            ->assertJson([
                'provider'   => 'steadfast',
                'risk_level' => 'safe',
                'risk_label' => 'Trusted',
            ]);

        $this->actingAsAdmin()
            ->postJson('/admin/orders/check-fraud', ['phone' => '01711223344'])
            ->assertOk()
            ->assertJson([
                'provider'   => 'steadfast',
                'risk_level' => 'safe',
                'risk_label' => 'Trusted',
            ]);
    }

    #[Test]
    public function steadfast_handles_scoring_disabled_ratio_payload_and_volume_bands(): void
    {
        Setting::put('steadfast_api_key', 'sf-key');
        Setting::put('steadfast_secret_key', 'sf-secret');
        Setting::put('fog_provider', 'steadfast');
        Setting::put('fog_steadfast_min_score', '60');
        Setting::put('fog_steadfast_block_risk_levels', 'danger,high');

        Http::fake([
            'portal.packzy.com/api/v1/fraud_check/score/01796465633' => Http::response([
                'status'             => 200,
                'phone'              => '01796465633',
                'score'              => null,
                'level'              => null,
                'reasons'            => [],
                'scoring_disabled'   => true,
                'doubtful_reports'   => false,
                'total_reports'      => 0,
                'delivery_ratio'     => 100,
                'cancellation_ratio' => 0,
                'return_ratio'       => 0,
                'volume_band'        => 'medium',
                'volume_range'       => '7',
                'delivered_count'    => null,
                'cancelled_count'    => null,
                'fraud_categories'   => [],
            ], 200),
            'portal.packzy.com/api/v1/fraud_check/score/01911223344' => Http::response([
                'status'             => 200,
                'phone'              => '01911223344',
                'score'              => null,
                'level'              => null,
                'reasons'            => [],
                'scoring_disabled'   => true,
                'doubtful_reports'   => true,
                'total_reports'      => 2,
                'delivery_ratio'     => 45,
                'cancellation_ratio' => 40,
                'return_ratio'       => 15,
                'volume_band'        => 'high',
                'volume_range'       => '20+',
                'delivered_count'    => null,
                'cancelled_count'    => null,
                'fraud_categories'   => ['fake_order'],
            ], 200),
            'portal.packzy.com/api/v1/fraud_check/score/01300000000' => Http::response([
                'status'             => 200,
                'phone'              => '01300000000',
                'score'              => null,
                'level'              => null,
                'reasons'            => [],
                'scoring_disabled'   => true,
                'doubtful_reports'   => false,
                'total_reports'      => 0,
                'delivery_ratio'     => 0,
                'cancellation_ratio' => 0,
                'return_ratio'       => 0,
                'volume_band'        => 'none',
                'volume_range'       => '0',
                'delivered_count'    => null,
                'cancelled_count'    => null,
                'fraud_categories'   => [],
            ], 200),
        ]);

        $service = new SteadfastFraudGuardService();

        // 1. Healthy customer with +88 prefix & hyphens normalized cleanly
        $good = $service->check('+8801796-465633');
        $normGood = $service->normalizeForFrontend($good);

        $this->assertSame('safe', $normGood['risk_level']);
        $this->assertSame('Safe', $normGood['risk_label']);
        $this->assertSame(100, $normGood['score']);
        $this->assertSame('Delivery Ratio', $normGood['metrics'][0]['label']);
        $this->assertSame('100%', $normGood['metrics'][0]['value']);
        $this->assertSame('Medium (~7)', $normGood['metrics'][2]['value']);
        $this->assertNotEmpty($normGood['steadfast_reasons']);
        $this->assertFalse($service->shouldBlock($good));
        $this->assertFalse($service->isFlagged($good));

        // 2. Repeated check uses cache (still only 1 HTTP call for 01796465633)
        $service->check('01796465633');
        Http::assertSentCount(1);

        // 3. Risky customer with reports & fraud_categories
        $risky = $service->check('01911223344');
        $normRisky = $service->normalizeForFrontend($risky);

        $this->assertSame('danger', $normRisky['risk_level']);
        $this->assertTrue($service->shouldBlock($risky));
        $this->assertTrue($service->isFlagged($risky));
        $this->assertStringContainsString('45% delivery ratio', (string) $service->getFlagReason($risky));
        $this->assertCount(3, $normRisky['reports']);

        // 4. Customer with zero parcel history fails open as No History
        $newCustomer = $service->check('01300000000');
        $normNew = $service->normalizeForFrontend($newCustomer);

        $this->assertSame('unknown', $normNew['risk_level']);
        $this->assertSame('No History', $normNew['risk_label']);
        $this->assertNull($normNew['score']);
        $this->assertFalse($service->shouldBlock($newCustomer));
        $this->assertFalse($service->isFlagged($newCustomer));
    }

    #[Test]
    public function steadfast_surfaces_401_auth_errors_without_retry_loops(): void
    {
        Setting::put('fog_provider', 'steadfast');
        Setting::put('steadfast_api_key', 'bad-key');
        Setting::put('steadfast_secret_key', 'bad-secret');

        Http::fake([
            'portal.packzy.com/api/v1/fraud_check/score/*' => Http::response(['message' => 'Unauthorized'], 401),
        ]);

        $this->actingAsAdmin()
            ->postJson('/admin/fake-order-guard/check-phone', [
                'phone'    => '01796465633',
                'provider' => 'steadfast',
            ])
            ->assertStatus(422)
            ->assertJsonFragment([
                'error' => 'Steadfast API authentication failed (HTTP 401). Verify your Api-Key and Secret-Key in Courier APIs settings.',
            ]);

        Http::assertSentCount(1);
    }
}
