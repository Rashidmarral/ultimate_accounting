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
        return $this->done($msg);
    }

    // Detailed "request a quote" form (Saudi market). Stored in the same inbox as contact messages.
    public function quote(Request $r)
    {
        if ($r->filled('website')) {
            return response()->json(['ok' => true]);
        }
        $d = $r->validate([
            'name' => 'required|string|max:150',
            'company' => 'nullable|string|max:190',
            'email' => 'nullable|email|max:190',
            'phone' => 'required|string|max:60',
            'message' => 'nullable|string|max:5000',
            'details' => 'required|array',
            'details.*' => 'nullable|max:600',
        ]);
        $details = collect($d['details'])->map(fn ($v) => is_array($v) ? implode(', ', array_map('strval', $v)) : (string) $v)->filter(fn ($v) => $v !== '')->all();
        $msg = Message::create([
            'type' => 'quote',
            'name' => $d['name'],
            'company' => $d['company'] ?? null,
            'email' => $d['email'] ?? null,
            'phone' => $d['phone'],
            'message' => $d['message'] ?? '',
            'details' => $details,
            'ip' => $r->ip(),
        ]);

        $to = Setting::getJson('content')['company']['email'] ?? null;
        if ($to && config('mail.default') !== 'log') {
            try {
                $lines = collect($details)->map(fn ($v, $k) => "$k: $v")->implode("\n");
                Mail::raw("New QUOTE request\n\nName: {$msg->name}\nCompany: {$msg->company}\nPhone: {$msg->phone}\nEmail: {$msg->email}\n\n$lines\n\nNotes: {$msg->message}", fn ($m) => $m->to($to)->subject('Quote request – ' . $msg->name));
            } catch (\Throwable $e) {
                report($e);
            }
        }
        return $this->done($msg);
    }

    // Job application (careers page). The CV is stored privately (not in public/) and is only
    // downloadable by the logged-in admin.
    public function career(Request $r)
    {
        if ($r->filled('website')) {
            return response()->json(['ok' => true]);
        }
        $d = $r->validate([
            'name' => 'required|string|max:150',
            'phone' => 'required|string|max:60',
            'email' => 'nullable|email|max:190',
            'position' => 'required|string|max:190',
            'experience' => 'nullable|string|max:100',
            'city' => 'nullable|string|max:100',
            'message' => 'nullable|string|max:4000',
            'cv' => 'nullable|file|mimes:pdf,doc,docx|max:5120',
        ]);
        $path = null;
        if ($r->hasFile('cv')) {
            $path = $r->file('cv')->storeAs('cv', \Illuminate\Support\Str::random(32) . '.' . strtolower($r->file('cv')->getClientOriginalExtension()), 'local');
        }
        $details = array_filter(['Position' => $d['position'], 'Experience' => $d['experience'] ?? null, 'City' => $d['city'] ?? null, 'CV' => $path ? 'attached' : null]);
        $msg = Message::create([
            'type' => 'career',
            'name' => $d['name'],
            'email' => $d['email'] ?? null,
            'phone' => $d['phone'],
            'message' => $d['message'] ?? '',
            'details' => $details,
            'attachment' => $path,
            'ip' => $r->ip(),
        ]);

        $to = Setting::getJson('content')['company']['email'] ?? null;
        if ($to && config('mail.default') !== 'log') {
            try {
                Mail::raw("New job application\n\nName: {$msg->name}\nPhone: {$msg->phone}\nEmail: {$msg->email}\nPosition: {$d['position']}\nExperience: " . ($d['experience'] ?? '-') . "\n\n{$msg->message}\n\n(CV: open the admin panel › Messages)", fn ($m) => $m->to($to)->subject('Job application – ' . $msg->name));
            } catch (\Throwable $e) {
                report($e);
            }
        }
        return $this->done($msg);
    }

    // Client review / feedback. Never published automatically: the team approves it in the admin inbox first.
    public function review(Request $r)
    {
        if ($r->filled('website')) {
            return response()->json(['ok' => true]);
        }
        $d = $r->validate([
            'name' => 'required|string|max:120',
            'company' => 'nullable|string|max:150',
            'role' => 'nullable|string|max:120',
            'rating' => 'required|integer|between:1,5',
            'message' => 'required|string|min:10|max:1200',
            'consent' => 'accepted',
        ]);
        $msg = Message::create([
            'type' => 'review',
            'name' => $d['name'],
            'company' => $d['company'] ?? null,
            'message' => $d['message'],
            'details' => array_filter(['Rating' => $d['rating'] . ' / 5', 'Role' => $d['role'] ?? null, 'Consent to publish' => 'yes']),
            'ip' => $r->ip(),
        ]);
        return $this->done($msg);
    }

    // Success response + a short confirmation e-mail to the visitor (only when mail is configured).
    private function done(Message $msg)
    {
        if ($msg->email && config('mail.default') !== 'log') {
            try {
                $co = Setting::getJson('content')['company'] ?? [];
                $name = $co['name']['en'] ?? 'Dynamic Core Contracting Company';
                Mail::raw("Dear {$msg->name},\n\nThank you for contacting $name. We have received your request and will get back to you shortly.\n\nReference: {$msg->ref}\n\nعزيزي {$msg->name}، شكراً لتواصلك معنا. استلمنا طلبك وسنتواصل معك قريباً. رقم المرجع: {$msg->ref}\n\n$name", fn ($m) => $m->to($msg->email)->subject("We received your request – {$msg->ref}"));
            } catch (\Throwable $e) {
                report($e);
            }
        }
        return response()->json(['ok' => true, 'ref' => $msg->ref]);
    }
}
