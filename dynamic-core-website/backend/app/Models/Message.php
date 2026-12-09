<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = ['type', 'name', 'company', 'email', 'phone', 'message', 'details', 'attachment', 'ip', 'read_at'];
    protected $hidden = ['attachment'];
    protected $appends = ['has_attachment'];
    protected $casts = ['read_at' => 'datetime', 'details' => 'array'];

    public function getHasAttachmentAttribute(): bool
    {
        return !empty($this->attachment);
    }
}
