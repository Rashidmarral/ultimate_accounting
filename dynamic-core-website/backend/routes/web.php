<?php

use Illuminate\Support\Facades\Route;

// Serve the React single-page website (built into public/app.html) for every page route.
Route::get('/{any?}', function () {
    $file = public_path('app.html');
    abort_unless(is_file($file), 404, 'Website build not found. Run: npm run build:deploy');
    return response()->file($file, ['Content-Type' => 'text/html; charset=UTF-8', 'Cache-Control' => 'no-cache']);
})->where('any', '^(?!api/|uploads/|assets/).*$');
