<?php

namespace Tests\Feature;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class BrandSettingsUnlockTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function brand_footer_credit_can_be_customized_and_hidden_without_verification_code(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)
            ->get('/admin/settings')
            ->assertOk();

        $this->assertNull(Setting::get('footer_credit_seed'));

        $this->actingAs($admin)
            ->put('/admin/settings/brand', [
                'site_name'             => 'My Custom Store',
                'footer_credit_enabled' => false,
                'footer_credit_prefix'  => 'POWERED BY',
                'footer_credit_name'    => 'MY AGENCY',
                'footer_credit_url'     => 'https://myagency.example.com',
            ])
            ->assertRedirect();

        $this->assertSame('0', Setting::get('footer_credit_enabled'));
        $this->assertSame('POWERED BY', Setting::get('footer_credit_prefix'));
        $this->assertSame('MY AGENCY', Setting::get('footer_credit_name'));
        $this->assertSame('https://myagency.example.com', Setting::get('footer_credit_url'));

        // Can re-enable without any verification code
        $this->actingAs($admin)
            ->putJson('/admin/settings/brand', [
                'site_name'             => 'My Custom Store',
                'footer_credit_enabled' => true,
                'footer_credit_prefix'  => 'BUILT BY',
                'footer_credit_name'    => 'CUSTOM BRAND',
                'footer_credit_url'     => 'https://custom.example.com',
            ])
            ->assertOk()
            ->assertJson(['section' => 'brand']);

        $this->assertSame('1', Setting::get('footer_credit_enabled'));
        $this->assertSame('BUILT BY', Setting::get('footer_credit_prefix'));
        $this->assertSame('CUSTOM BRAND', Setting::get('footer_credit_name'));
    }
}
