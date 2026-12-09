<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = ['ref', 'type', 'status', 'notes', 'name', 'company', 'email', 'phone', 'message', 'details', 'attachment', 'ip', 'read_at'];
    protected $hidden = ['attachment'];
    protected $appends = ['has_attachment'];
    protected $casts = ['read_at' => 'datetime', 'details' => 'array'];

    public const STATUSES = ['new', 'contacted', 'quoted', 'won', 'lost'];

    // Human-friendly reference shown to the visitor and in the admin, e.g. DC-Q-000123.
    protected static function booted(): void
    {
        static::created(function (Message $m) {
            $m->forceFill(['ref' => sprintf('DC-%s-%06d', ['quote' => 'Q', 'career' => 'J', 'review' => 'R'][$m->type] ?? 'M', $m->id)])->saveQuietly();
        });
    }

    public function getHasAttachmentAttribute(): bool
    {
        return !empty($this->attachment);
    }
}
