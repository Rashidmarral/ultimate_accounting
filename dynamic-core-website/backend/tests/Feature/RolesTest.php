<?php

namespace Tests\Feature;

use App\Models\Message;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RolesTest extends TestCase
{
    use RefreshDatabase;

    private function as(string $role, string $email = null): array
    {
        $email ??= "$role@test.local";
        $u = User::factory()->create(['email' => $email, 'password' => 'Secret123']);
        $u->forceFill(['role' => $role])->save();
        $token = $this->postJson('/api/admin/login', ['email' => $email, 'password' => 'Secret123'])->assertOk()->json('token');
        return ['Authorization' => "Bearer $token"];
    }

    public function test_permission_matrix(): void
    {
        $admin = $this->as('admin');
        $editor = $this->as('editor');
        $sales = $this->as('sales');

        // content / gallery: admin + editor
        $this->getJson('/api/admin/content', $admin)->assertOk();
        $this->getJson('/api/admin/content', $editor)->assertOk();
        $this->getJson('/api/admin/content', $sales)->assertStatus(403);
        $this->getJson('/api/admin/gallery', $sales)->assertStatus(403);
        // inbox: everyone
        foreach ([$admin, $editor, $sales] as $h) {
            $this->getJson('/api/admin/messages', $h)->assertOk();
            $this->getJson('/api/admin/stats', $h)->assertOk();
        }
        // backup, reset, team: admin only
        foreach ([$editor, $sales] as $h) {
            $this->getJson('/api/admin/users', $h)->assertStatus(403);
            $this->getJson('/api/admin/content/export', $h)->assertStatus(403);
            $this->deleteJson('/api/admin/content', [], $h)->assertStatus(403);
        }
        $this->getJson('/api/admin/users', $admin)->assertOk()->assertJsonCount(3);
        $this->getJson('/api/admin/me', $sales)->assertJsonPath('role', 'sales');
    }

    public function test_team_management_rules(): void
    {
        $h = $this->as('admin');
        $me = User::where('email', 'admin@test.local')->first();
        $new = $this->postJson('/api/admin/users', ['name' => 'Sara', 'email' => 'sara@test.local', 'password' => 'Password1', 'role' => 'sales'], $h)->assertStatus(201)->json('id');
        $this->postJson('/api/admin/users', ['name' => 'Dup', 'email' => 'sara@test.local', 'password' => 'Password1', 'role' => 'sales'], $h)->assertStatus(422);
        $this->postJson('/api/admin/users', ['name' => 'X', 'email' => 'x@test.local', 'password' => 'Password1', 'role' => 'owner'], $h)->assertStatus(422);

        // new user can log in; deactivating signs them out and blocks login
        $sh = $this->postJson('/api/admin/login', ['email' => 'sara@test.local', 'password' => 'Password1'])->assertOk()->json('token');
        $this->getJson('/api/admin/me', ['Authorization' => "Bearer $sh"])->assertOk();
        $this->patchJson("/api/admin/users/$new", ['active' => false], $h)->assertOk();
        $this->getJson('/api/admin/me', ['Authorization' => "Bearer $sh"])->assertStatus(401);
        $this->postJson('/api/admin/login', ['email' => 'sara@test.local', 'password' => 'Password1'])->assertStatus(422);

        // cannot lock yourself out
        $this->patchJson("/api/admin/users/{$me->id}", ['role' => 'sales'], $h)->assertStatus(422);
        $this->patchJson("/api/admin/users/{$me->id}", ['active' => false], $h)->assertStatus(422);
        $this->deleteJson("/api/admin/users/{$me->id}", [], $h)->assertStatus(422);
        $this->deleteJson("/api/admin/users/$new", [], $h)->assertOk();
    }

    public function test_review_is_moderated_then_published_as_testimonial(): void
    {
        $editor = $this->as('editor');
        $sales = $this->as('sales');
        $this->postJson('/api/reviews', ['name' => 'Khalid', 'rating' => 5, 'message' => 'Excellent paving work, on time.'])->assertStatus(422); // consent required
        $this->postJson('/api/reviews', ['name' => 'Khalid', 'company' => 'ABC Dev', 'role' => 'Project manager', 'rating' => 5, 'message' => 'Excellent paving work, on time.', 'consent' => true])->assertOk()->assertJsonStructure(['ref']);
        $this->assertStringContainsString('DC-R-', Message::first()->ref);
        $this->assertSame([], $this->getJson('/api/site')->json('content.trust.testimonials') ?? []); // not public yet

        $id = Message::first()->id;
        $this->postJson("/api/admin/messages/$id/testimonial", [], $sales)->assertStatus(403);
        $this->postJson("/api/admin/messages/$id/testimonial", [], $editor)->assertOk();
        $t = $this->getJson('/api/site')->json('content.trust.testimonials');
        $this->assertSame('Khalid', $t[0]['name']);
        $this->assertSame('Project manager, ABC Dev', $t[0]['role']['en']);
        $this->postJson("/api/admin/messages/$id/testimonial", [], $editor)->assertStatus(422); // no duplicates
    }
}
