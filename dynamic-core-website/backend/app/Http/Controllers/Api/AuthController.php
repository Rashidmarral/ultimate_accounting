<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function login(Request $r)
    {
        $d = $r->validate(['email' => 'required|email', 'password' => 'required|string']);
        $user = User::where('email', $d['email'])->first();
        if (!$user || !$user->active || !Hash::check($d['password'], $user->password)) {
            return response()->json(['message' => 'Invalid email or password'], 422);
        }
        $token = Str::random(60);
        $user->forceFill(['api_token' => hash('sha256', $token), 'token_expires_at' => now()->addDays(7)])->save();
        return response()->json(['token' => $token, 'user' => ['name' => $user->name, 'email' => $user->email, 'role' => $user->role]]);
    }

    public function me(Request $r)
    {
        $u = $r->user();
        return response()->json(['name' => $u->name, 'email' => $u->email, 'role' => $u->role]);
    }

    public function logout(Request $r)
    {
        $r->user()->forceFill(['api_token' => null, 'token_expires_at' => null])->save();
        return response()->json(['ok' => true]);
    }

    public function password(Request $r)
    {
        $d = $r->validate(['current' => 'required|string', 'password' => 'required|string|min:8|confirmed']);
        $u = $r->user();
        if (!Hash::check($d['current'], $u->password)) {
            return response()->json(['message' => 'Current password is incorrect'], 422);
        }
        $u->forceFill(['password' => Hash::make($d['password'])])->save();
        return response()->json(['ok' => true]);
    }
}
