<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;

class ContentController extends Controller
{
    public function show()
    {
        return response()->json(['content' => Setting::getJson('content', (object) [])]);
    }

    // Replaces the whole content document (the admin sends the full merged document).
    public function update(Request $r)
    {
        // Read the raw JSON body: Laravel's input middleware turns "" into null, which would
        // make cleared fields fall back to the defaults.
        $body = json_decode($r->getContent(), true);
        abort_unless(is_array($body) && is_array($body['content'] ?? null), 422, 'Invalid content');
        abort_if(strlen($r->getContent()) > 2_000_000, 422, 'Content too large');
        Setting::putJson('content', $body['content']);
        return response()->json(['ok' => true]);
    }

    public function reset()
    {
        Setting::where('key', 'content')->delete();
        return response()->json(['ok' => true]);
    }
}
