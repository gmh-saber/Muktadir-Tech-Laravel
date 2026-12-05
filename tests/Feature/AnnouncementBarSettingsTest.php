<?php

namespace Tests\Feature;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class AnnouncementBarSettingsTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function seller_can_toggle_announcement_bar_on_and_off_and_empty_text_never_activates_bar(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        // 1. Enabled + non-empty text + relative link -> visible
        $this->actingAs($admin)
            ->putJson('/admin/settings/homepage', [
                'header_promo_enabled' => true,
                'header_promo_text'    => 'Free nationwide delivery on orders over 500!',
                'header_promo_link'    => '/shop',
            ])
            ->assertOk()
            ->assertJson(['section' => 'homepage']);

        $this->assertSame('1', Setting::get('header_promo_enabled'));
        $this->assertSame('/shop', Setting::get('header_promo_link'));

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('promoEnabled', true)
                ->where('promoText', 'Free nationwide delivery on orders over 500!')
                ->where('promoLink', '/shop')
            );

        // 2. Seller toggles bar OFF -> hidden even though promo copy remains saved
        $this->actingAs($admin)
            ->putJson('/admin/settings/homepage', [
                'header_promo_enabled' => false,
                'header_promo_text'    => 'Free nationwide delivery on orders over 500!',
                'header_promo_link'    => 'https://example.com/deals',
            ])
            ->assertOk();

        $this->assertSame('0', Setting::get('header_promo_enabled'));
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('promoEnabled', false)
                ->where('promoText', 'Free nationwide delivery on orders over 500!')
            );

        // 3. Enabled toggle + empty/whitespace text -> hidden (no empty bar above navbar)
        $this->actingAs($admin)
            ->putJson('/admin/settings/homepage', [
                'header_promo_enabled' => true,
                'header_promo_text'    => '   ',
                'header_promo_link'    => '',
            ])
            ->assertOk();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('promoEnabled', false)
                ->where('promoText', '')
            );

        // 4. Unsafe javascript: scheme rejected by validation
        $this->actingAs($admin)
            ->putJson('/admin/settings/homepage', [
                'header_promo_enabled' => true,
                'header_promo_text'    => 'Sale',
                'header_promo_link'    => 'javascript:alert(1)',
            ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['header_promo_link']);
    }
}
