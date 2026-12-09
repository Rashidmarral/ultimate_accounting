<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

// Baseline hardening headers for every response.
class SecurityHeaders
{
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);
        $h = $response->headers;
        $h->set('X-Content-Type-Options', 'nosniff');
        $h->set('X-Frame-Options', 'SAMEORIGIN');
        $h->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $h->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
        if ($request->isSecure()) {
            $h->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }
        if ($request->is('api/*')) {
            $h->set('Cache-Control', $h->get('Cache-Control') && !str_contains($h->get('Cache-Control'), 'private') ? $h->get('Cache-Control') : 'no-store');
        }
        return $response;
    }
}
