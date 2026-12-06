<?php

namespace Tests\Feature;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class MailConfigurationTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function configure_mail_from_settings_supports_alt_ports_and_trims_credentials(): void
    {
        $mailer = configure_mail_from_settings([
            'mail_mailer'       => 'smtp',
            'mail_host'         => '  smtp.resend.com  ',
            'mail_port'         => '2587',
            'mail_username'     => '  resend  ',
            'mail_password'     => 're_test_key',
            'mail_encryption'   => 'tls',
            'mail_from_address' => 'no-reply@muktadir.tech',
            'mail_from_name'    => 'Muktadir Tech',
        ]);

        $this->assertSame('smtp', $mailer);
        $this->assertSame('smtp.resend.com', config('mail.mailers.smtp.host'));
        $this->assertSame(2587, config('mail.mailers.smtp.port'));
        $this->assertSame('resend', config('mail.mailers.smtp.username'));
        $this->assertSame('smtp', config('mail.mailers.smtp.scheme'));
        $this->assertSame('tls', config('mail.mailers.smtp.encryption'));

        configure_mail_from_settings([
            'mail_mailer'     => 'smtp',
            'mail_host'       => 'smtp.resend.com',
            'mail_port'       => '2465',
            'mail_encryption' => 'tls',
        ]);

        $this->assertSame('smtps', config('mail.mailers.smtp.scheme'));
        $this->assertSame(2465, config('mail.mailers.smtp.port'));
    }

    #[Test]
    public function admin_can_save_and_test_alt_smtp_port_2587(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)
            ->put('/admin/settings/mail', [
                'mail_mailer'       => 'smtp',
                'mail_host'         => 'smtp.resend.com',
                'mail_port'         => '2587',
                'mail_username'     => 'resend',
                'mail_encryption'   => 'tls',
                'mail_from_address' => 'no-reply@muktadir.tech',
                'mail_from_name'    => 'Muktadir Tech',
            ])
            ->assertRedirect();

        $this->assertSame('2587', Setting::get('mail_port'));
        $this->assertSame('smtp.resend.com', Setting::get('mail_host'));

        Mail::shouldReceive('raw')->once();

        $this->actingAs($admin)
            ->postJson('/admin/settings/test-mail', [
                'test_email'        => 'gmh.saber.0@gmail.com',
                'mail_mailer'       => 'smtp',
                'mail_host'         => 'smtp.resend.com',
                'mail_port'         => '2587',
                'mail_username'     => 'resend',
                'mail_encryption'   => 'tls',
                'mail_from_address' => 'no-reply@muktadir.tech',
                'mail_from_name'    => 'Muktadir Tech',
            ])
            ->assertOk()
            ->assertJson([
                'success' => true,
                'mailer'  => 'smtp',
            ]);
    }
}
