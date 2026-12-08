<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use App\Models\Message;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class SiteController extends Controller
{
    // Everything the public website needs in one request.
    public function show()
    {
        return response()->json([
            'content' => Setting::getJson('content', (object) []),
            'gallery' => GalleryItem::where('published', true)->orderBy('sort')->orderBy('id')->get()->map->toApi()->values(),
        ])->header('Cache-Control', 'no-cache');
    }

    public function contact(Request $r)
    {
        // Honeypot: bots fill the hidden field, humans don't.
        if ($r->filled('website')) {
            return response()->json(['ok' => true]);
        }
        $d = $r->validate([
            'name' => 'required|string|max:150',
            'email' => 'nullable|email|max:190',
            'phone' => 'nullable|string|max:60',
            'message' => 'required|string|max:5000',
        ]);
        $msg = Message::create($d + ['ip' => $r->ip()]);

        // Optional email notification (works once MAIL_* is configured in .env)
        $to = Setting::getJson('content')['company']['email'] ?? null;
        if ($to && config('mail.default') !== 'log') {
            try {
                Mail::raw("New website enquiry\n\nName: {$msg->name}\nEmail: {$msg->email}\nPhone: {$msg->phone}\n\n{$msg->message}", fn ($m) => $m->to($to)->subject('Website enquiry – ' . $msg->name));
            } catch (\Throwable $e) {
                report($e);
            }
        }
        return response()->json(['ok' => true]);
    }
}
