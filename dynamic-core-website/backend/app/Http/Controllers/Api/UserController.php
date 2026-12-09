<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

// Team management (admin role only). Roles: admin = everything, editor = website content + gallery + inbox,
// sales = inbox only.
class UserController extends Controller
{
    private const ROLES = ['admin', 'editor', 'sales'];

    public function index()
    {
        return response()->json(User::orderBy('id')->get(['id', 'name', 'email', 'role', 'active', 'created_at']));
    }

    public function store(Request $r)
    {
        $d = $r->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:190|unique:users,email',
            'password' => 'required|string|min:8|max:100',
            'role' => ['required', Rule::in(self::ROLES)],
        ]);
        $u = User::create(['name' => $d['name'], 'email' => $d['email'], 'password' => $d['password']]);
        $u->forceFill(['role' => $d['role'], 'active' => true])->save();
        return response()->json($u->only('id', 'name', 'email', 'role', 'active'), 201);
    }

    public function update(User $user, Request $r)
    {
        $d = $r->validate([
            'name' => 'sometimes|string|max:120',
            'role' => ['sometimes', Rule::in(self::ROLES)],
            'active' => 'sometimes|boolean',
            'password' => 'sometimes|nullable|string|min:8|max:100',
        ]);
        $self = $user->id === $r->user()->id;
        // Nobody can lock themselves out or remove the last administrator.
        abort_if($self && ((isset($d['role']) && $d['role'] !== 'admin') || (isset($d['active']) && !$d['active'])), 422, 'You cannot change your own role or deactivate yourself.');
        if (isset($d['name'])) {
            $user->name = $d['name'];
        }
        if (isset($d['role'])) {
            $user->role = $d['role'];
        }
        if (isset($d['active'])) {
            $user->active = $d['active'];
        }
        if (!empty($d['password'])) {
            $user->password = $d['password'];
        }
        // A changed role, password or deactivation signs that person out everywhere.
        if (!$self && (isset($d['role']) || isset($d['active']) || !empty($d['password']))) {
            $user->api_token = null;
            $user->token_expires_at = null;
        }
        $user->save();
        return response()->json($user->only('id', 'name', 'email', 'role', 'active'));
    }

    public function destroy(User $user, Request $r)
    {
        abort_if($user->id === $r->user()->id, 422, 'You cannot delete your own account.');
        $user->delete();
        return response()->json(['ok' => true]);
    }
}
