<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

// Usage: ->middleware('role:admin,editor'). Runs after the 'admin' (token) middleware.
class RequireRole
{
    public function handle(Request $request, Closure $next, string ...$roles)
    {
        $user = $request->user();
        if (!$user || !in_array($user->role, $roles, true)) {
            return response()->json(['message' => 'Your role does not allow this action.'], 403);
        }
        return $next($request);
    }
}
