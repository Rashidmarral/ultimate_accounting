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

    // Backup: download the saved content as JSON (restore it with POST /admin/content/import).
    public function export()
    {
        return response()->streamDownload(fn () => print(json_encode(['dynamic-core-content' => 1, 'content' => Setting::getJson('content', (object) [])], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT)),
            'dynamic-core-content-' . now()->format('Y-m-d') . '.json', ['Content-Type' => 'application/json']);
    }

    public function import(Request $r)
    {
        $r->validate(['file' => 'required|file|max:4096']);
        $body = json_decode(file_get_contents($r->file('file')->getRealPath()), true);
        abort_unless(is_array($body) && ($body['dynamic-core-content'] ?? null) === 1 && is_array($body['content'] ?? null), 422, 'This is not a Dynamic Core content backup file.');
        Setting::putJson('content', $body['content']);
        return response()->json(['ok' => true]);
    }

    public function reset()
    {
        Setting::where('key', 'content')->delete();
        return response()->json(['ok' => true]);
    }
}
