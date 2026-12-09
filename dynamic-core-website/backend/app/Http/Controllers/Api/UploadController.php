<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\MediaService;
use Illuminate\Http\Request;

// Single-file upload for logo / hero video / content images. Returns the public URL.
class UploadController extends Controller
{
    public function store(Request $r, MediaService $media)
    {
        $r->validate(['file' => 'required|file|max:51200']);
        return response()->json($media->store($r->file('file')));
    }
}
