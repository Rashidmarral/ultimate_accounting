<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GalleryItem extends Model
{
    protected $fillable = ['path', 'category', 'caption_en', 'caption_ar', 'sort', 'published'];
    protected $casts = ['published' => 'boolean'];

    public function toApi(): array
    {
        return [
            'id' => $this->id,
            'url' => '/' . ltrim($this->path, '/'),
            'category' => $this->category,
            'caption' => ['en' => $this->caption_en ?? '', 'ar' => $this->caption_ar ?? ''],
            'published' => $this->published,
            'sort' => $this->sort,
        ];
    }
}
