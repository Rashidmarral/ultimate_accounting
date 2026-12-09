<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use App\Models\Message;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class MessageController extends Controller
{
    private function filtered(Request $r)
    {
        $q = Message::query();
        if (in_array($r->query('type'), ['contact', 'quote', 'career', 'review'], true)) {
            $q->where('type', $r->query('type'));
        }
        if (in_array($r->query('status'), Message::STATUSES, true)) {
            $q->where('status', $r->query('status'));
        }
        if ($r->query('unread')) {
            $q->whereNull('read_at');
        }
        if ($s = trim((string) $r->query('q'))) {
            $like = '%' . str_replace(['%', '_'], ['\%', '\_'], $s) . '%';
            $q->where(fn ($w) => $w->where('name', 'like', $like)->orWhere('company', 'like', $like)->orWhere('email', 'like', $like)
                ->orWhere('phone', 'like', $like)->orWhere('ref', 'like', $like)->orWhere('message', 'like', $like)->orWhere('details', 'like', $like));
        }
        return $q->orderByDesc('id');
    }

    public function index(Request $r)
    {
        $page = $this->filtered($r)->paginate(min(100, max(10, (int) $r->query('per_page', 30))));
        return response()->json([
            'data' => $page->items(),
            'total' => $page->total(),
            'last_page' => $page->lastPage(),
            'page' => $page->currentPage(),
        ]);
    }

    // Excel-friendly CSV of the current filter (UTF-8 BOM so Arabic opens correctly).
    public function export(Request $r)
    {
        $rows = $this->filtered($r)->limit(10000)->get();
        $safe = fn ($v) => preg_match('/^[=+\-@\t\r]/', (string) $v) ? "'" . $v : (string) $v; // block CSV/formula injection
        return response()->streamDownload(function () use ($rows, $safe) {
            $o = fopen('php://output', 'w');
            fwrite($o, "\xEF\xBB\xBF");
            fputcsv($o, ['Ref', 'Date', 'Type', 'Status', 'Name', 'Company', 'Phone', 'Email', 'Message', 'Details', 'Notes']);
            foreach ($rows as $m) {
                fputcsv($o, array_map($safe, [$m->ref, $m->created_at, $m->type, $m->status, $m->name, $m->company, $m->phone, $m->email, $m->message,
                    collect($m->details ?? [])->map(fn ($v, $k) => "$k: " . (is_array($v) ? implode(', ', $v) : $v))->implode(' | '), $m->notes]));
            }
            fclose($o);
        }, 'dynamic-core-messages-' . now()->format('Y-m-d') . '.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    // Mark read/unread, change pipeline status, save internal notes.
    public function read(Message $message, Request $r)
    {
        $d = $r->validate(['read' => 'sometimes|boolean', 'status' => 'sometimes|in:' . implode(',', Message::STATUSES), 'notes' => 'sometimes|nullable|string|max:5000']);
        if (array_key_exists('read', $d)) {
            $message->read_at = $d['read'] ? ($message->read_at ?? now()) : null;
        }
        if (isset($d['status'])) {
            $message->status = $d['status'];
        }
        if (array_key_exists('notes', $d)) {
            $message->notes = $d['notes'];
        }
        $message->save();
        return response()->json($message);
    }

    // Turns an approved client review into a testimonial on the website (Trust section).
    public function publishTestimonial(Message $message)
    {
        abort_unless($message->type === 'review', 422, 'Only client reviews can be published as testimonials.');
        abort_if(($message->details['Published'] ?? null) === 'yes', 422, 'This review is already published.');
        $content = Setting::getJson('content', []);
        $content = is_array($content) ? $content : [];
        $list = collect($content['trust']['testimonials'] ?? [])->filter(fn ($t) => !empty($t['quote']['en']) || !empty($t['quote']['ar']))->values()->all();
        $role = trim(($message->details['Role'] ?? '') . ($message->company ? ($message->details['Role'] ?? '' ? ', ' : '') . $message->company : ''));
        $list[] = ['quote' => ['en' => $message->message, 'ar' => $message->message], 'name' => $message->name, 'role' => ['en' => $role, 'ar' => $role]];
        $content['trust']['testimonials'] = $list;
        Setting::putJson('content', $content);
        $message->details = ($message->details ?? []) + ['Published' => 'yes'];
        $message->status = 'won';
        $message->save();
        return response()->json($message);
    }

    public function cv(Message $message)
    {
        abort_unless($message->attachment && !str_contains($message->attachment, '..') && \Storage::disk('local')->exists($message->attachment), 404);
        return \Storage::disk('local')->download($message->attachment, 'CV-' . Str::slug($message->name) . '.' . pathinfo($message->attachment, PATHINFO_EXTENSION));
    }

    public function destroy(Message $message)
    {
        if ($message->attachment) {
            \Storage::disk('local')->delete($message->attachment);
        }
        $message->delete();
        return response()->json(['ok' => true]);
    }

    public function stats()
    {
        $by = Message::selectRaw('type, count(*) c')->groupBy('type')->pluck('c', 'type');
        return response()->json([
            'messages' => Message::count(),
            'unread' => Message::whereNull('read_at')->count(),
            'photos' => GalleryItem::count(),
            'quotes' => (int) ($by['quote'] ?? 0),
            'careers' => (int) ($by['career'] ?? 0),
            'contacts' => (int) ($by['contact'] ?? 0),
            'reviews' => (int) ($by['review'] ?? 0),
            'last7' => Message::where('created_at', '>=', now()->subDays(7))->count(),
            'won' => Message::where('status', 'won')->count(),
            'recent' => Message::orderByDesc('id')->limit(5)->get(['id', 'ref', 'type', 'name', 'created_at', 'read_at']),
        ]);
    }
}
