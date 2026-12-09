<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index()
    {
        return response()->json(Message::orderByDesc('id')->limit(500)->get());
    }

    public function read(Message $message, Request $r)
    {
        $message->update(['read_at' => $r->boolean('read', true) ? now() : null]);
        return response()->json($message);
    }

    public function cv(Message $message)
    {
        abort_unless($message->attachment && !str_contains($message->attachment, '..') && \Storage::disk('local')->exists($message->attachment), 404);
        return \Storage::disk('local')->download($message->attachment, 'CV-' . \Illuminate\Support\Str::slug($message->name) . '.' . pathinfo($message->attachment, PATHINFO_EXTENSION));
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
        return response()->json([
            'messages' => Message::count(),
            'unread' => Message::whereNull('read_at')->count(),
            'photos' => \App\Models\GalleryItem::count(),
        ]);
    }
}
