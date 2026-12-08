<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = ['type', 'name', 'company', 'email', 'phone', 'message', 'details', 'ip', 'read_at'];
    protected $casts = ['read_at' => 'datetime', 'details' => 'array'];
}
