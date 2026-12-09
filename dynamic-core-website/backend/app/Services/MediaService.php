<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

// Stores uploads in public/uploads (works on shared hosting – no storage:link needed)
// and downsizes large photos so the website stays fast.
class MediaService
{
    public const IMAGE_EXT = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
    public const VIDEO_EXT = ['mp4', 'webm'];

    public function store(UploadedFile $file, int $maxWidth = 2000): array
    {
        $ext = strtolower($file->getClientOriginalExtension() ?: $file->guessExtension());
        $isImage = in_array($ext, self::IMAGE_EXT, true);
        $isVideo = in_array($ext, self::VIDEO_EXT, true);
        abort_unless($isImage || $isVideo, 422, 'Unsupported file type. Use JPG, PNG, WEBP, GIF, MP4 or WEBM.');

        $dir = 'uploads/' . date('Y/m');
        $name = Str::random(20) . '.' . $ext;
        $file->move(public_path($dir), $name);
        $rel = "$dir/$name";

        if ($isImage && $ext !== 'gif') {
            $this->shrink(public_path($rel), $ext, $maxWidth);
        }
        return ['path' => $rel, 'url' => '/' . $rel, 'type' => $isImage ? 'image' : 'video'];
    }

    public function delete(?string $path): void
    {
        if ($path && str_starts_with($path, 'uploads/') && !str_contains($path, '..')) {
            @unlink(public_path($path));
        }
    }

    private function shrink(string $file, string $ext, int $maxWidth): void
    {
        if (!function_exists('imagecreatetruecolor')) return;
        [$w, $h] = @getimagesize($file) ?: [0, 0];
        if (!$w || $w <= $maxWidth) return;
        $src = match ($ext) { 'png' => @imagecreatefrompng($file), 'webp' => @imagecreatefromwebp($file), default => @imagecreatefromjpeg($file) };
        if (!$src) return;
        $nh = (int) round($h * $maxWidth / $w);
        $dst = imagecreatetruecolor($maxWidth, $nh);
        if (in_array($ext, ['png', 'webp'], true)) { imagealphablending($dst, false); imagesavealpha($dst, true); }
        imagecopyresampled($dst, $src, 0, 0, 0, 0, $maxWidth, $nh, $w, $h);
        match ($ext) { 'png' => imagepng($dst, $file, 8), 'webp' => imagewebp($dst, $file, 82), default => imagejpeg($dst, $file, 82) };
    }
}
