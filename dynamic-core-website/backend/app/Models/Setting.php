<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = ['key', 'value'];

    public static function getJson(string $key, $default = null)
    {
        $row = static::where('key', $key)->first();
        return $row && $row->value !== null ? json_decode($row->value, true) : $default;
    }

    public static function putJson(string $key, $value): void
    {
        static::updateOrCreate(['key' => $key], ['value' => json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
    }
}
