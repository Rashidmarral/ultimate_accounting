<?php

namespace Tests\Feature;

use App\Models\Message;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SiteTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): array
    {
        User::factory()->create(['email' => 'a@test.local', 'password' => 'Secret123']);
        $token = $this->postJson('/api/admin/login', ['email' => 'a@test.local', 'password' => 'Secret123'])->assertOk()->json('token');
        return ['Authorization' => "Bearer $token"];
    }

    public function test_site_payload_and_security_headers(): void
    {
        $this->getJson('/api/site')->assertOk()->assertJsonStructure(['content', 'gallery'])
            ->assertHeader('X-Content-Type-Options', 'nosniff')->assertHeader('X-Frame-Options', 'SAMEORIGIN');
    }

    public function test_contact_quote_and_career_forms_store_messages_with_reference(): void
    {
        $this->postJson('/api/contact', ['name' => 'Ali', 'message' => 'Hello'])->assertOk()->assertJsonPath('ok', true);
        $q = $this->postJson('/api/quote', ['name' => 'Omar', 'phone' => '0500000000', 'details' => ['Services' => ['Roads', 'Asphalt'], 'City' => 'Makkah']])->assertOk();
        $this->assertMatchesRegularExpression('/^DC-Q-\d{6}$/', $q->json('ref'));
        $this->assertSame('Roads, Asphalt', Message::where('type', 'quote')->first()->details['Services']);

        Storage::fake('local');
        $c = $this->post('/api/careers', ['name' => 'Sam', 'phone' => '0500000001', 'position' => 'Foreman', 'cv' => UploadedFile::fake()->create('cv.pdf', 100, 'application/pdf')], ['Accept' => 'application/json'])->assertOk();
        $this->assertMatchesRegularExpression('/^DC-J-\d{6}$/', $c->json('ref'));
        $this->assertTrue(Message::where('type', 'career')->first()->has_attachment);
    }

    public function test_forms_validate_and_ignore_honeypot_bots(): void
    {
        $this->postJson('/api/contact', ['name' => ''])->assertStatus(422);
        $this->postJson('/api/quote', ['name' => 'x', 'phone' => '1'])->assertStatus(422);
        $this->postJson('/api/contact', ['name' => 'Bot', 'message' => 'spam', 'website' => 'http://spam'])->assertOk();
        $this->assertSame(0, Message::count());
        $this->post('/api/careers', ['name' => 'a', 'phone' => '1', 'position' => 'x', 'cv' => UploadedFile::fake()->create('virus.exe', 10)], ['Accept' => 'application/json'])->assertStatus(422);
    }

    public function test_admin_endpoints_require_login(): void
    {
        foreach (['/api/admin/messages', '/api/admin/stats', '/api/admin/content', '/api/admin/messages/export', '/api/admin/content/export'] as $u) {
            $this->getJson($u)->assertStatus(401);
        }
        $this->postJson('/api/admin/login', ['email' => 'nobody@test.local', 'password' => 'wrong'])->assertStatus(422);
    }

    public function test_expired_token_is_rejected(): void
    {
        $h = $this->admin();
        User::first()->forceFill(['token_expires_at' => now()->subMinute()])->save();
        $this->getJson('/api/admin/me', $h)->assertStatus(401);
    }

    public function test_inbox_filter_status_notes_and_csv_export(): void
    {
        $h = $this->admin();
        $this->postJson('/api/contact', ['name' => 'Ali', 'message' => 'Need paving'])->assertOk();
        $this->postJson('/api/quote', ['name' => '=cmd()', 'phone' => '050', 'details' => ['City' => 'Jeddah']])->assertOk();
        $this->getJson('/api/admin/messages?type=quote', $h)->assertOk()->assertJsonPath('total', 1);
        $this->getJson('/api/admin/messages?q=paving', $h)->assertJsonPath('total', 1);
        $id = Message::where('type', 'contact')->value('id');
        $this->patchJson("/api/admin/messages/$id", ['status' => 'won', 'notes' => 'Called'], $h)->assertOk()->assertJsonPath('status', 'won');
        $this->patchJson("/api/admin/messages/$id", ['status' => 'bogus'], $h)->assertStatus(422);
        $csv = $this->get('/api/admin/messages/export', $h)->assertOk()->streamedContent();
        $this->assertStringContainsString("'=cmd()", $csv); // formula injection neutralised
        $this->assertStringContainsString('Called', $csv);
        $this->getJson('/api/admin/stats', $h)->assertJsonPath('quotes', 1)->assertJsonPath('won', 1);
    }

    public function test_content_backup_roundtrip(): void
    {
        $h = $this->admin();
        $this->putJson('/api/admin/content', ['content' => ['company' => ['phone' => '123']]], $h)->assertOk();
        $json = $this->get('/api/admin/content/export', $h)->assertOk()->streamedContent();
        $this->deleteJson('/api/admin/content', [], $h)->assertOk();
        $file = UploadedFile::fake()->createWithContent('b.json', $json);
        $this->post('/api/admin/content/import', ['file' => $file], $h + ['Accept' => 'application/json'])->assertOk();
        $this->getJson('/api/admin/content', $h)->assertJsonPath('content.company.phone', '123');
        $bad = UploadedFile::fake()->createWithContent('x.json', '{"hello":1}');
        $this->post('/api/admin/content/import', ['file' => $bad], $h + ['Accept' => 'application/json'])->assertStatus(422);
    }

    public function test_robots_and_sitemap(): void
    {
        $this->get('/robots.txt')->assertOk()->assertSee('Disallow: /admin');
        $this->get('/sitemap.xml')->assertOk()->assertSee('/careers');
    }
}
