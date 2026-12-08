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
        $r->validate(['content' => 'required|array']);
        $json = json_encode($r->input('content'));
        abort_if(strlen($json) > 2_000_000, 422, 'Content too large');
        Setting::putJson('content', $r->input('content'));
        return response()->json(['ok' => true]);
    }

    public function reset()
    {
        Setting::where('key', 'content')->delete();
        return response()->json(['ok' => true]);
    }
}
