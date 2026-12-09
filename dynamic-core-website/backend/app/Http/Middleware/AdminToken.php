<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;

// Bearer-token guard for the admin API. Tokens are stored hashed (sha256).
class AdminToken
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->bearerToken();
        $user = $token ? User::where('api_token', hash('sha256', $token))->first() : null;
        if ($user && $user->token_expires_at && $user->token_expires_at->isPast()) {
            $user->forceFill(['api_token' => null, 'token_expires_at' => null])->save();
            $user = null;
        }
        if ($user && !$user->active) {
            $user = null;
        }
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }
        $request->setUserResolver(fn () => $user);
        return $next($request);
    }
}
