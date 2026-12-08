<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use App\Services\MediaService;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    public function index()
    {
        return response()->json(GalleryItem::orderBy('sort')->orderBy('id')->get()->map->toApi()->values());
    }

    // Accepts several images at once: images[] + category
    public function store(Request $r, MediaService $media)
    {
        $r->validate(['images' => 'required|array|max:40', 'images.*' => 'file|max:20480', 'category' => 'nullable|string|max:40']);
        $next = (int) GalleryItem::max('sort') + 1;
        $out = [];
        foreach ($r->file('images') as $file) {
            $saved = $media->store($file, 1800);
            abort_unless($saved['type'] === 'image', 422, 'Gallery accepts images only');
            $out[] = GalleryItem::create(['path' => $saved['path'], 'category' => $r->input('category', 'other'), 'sort' => $next++, 'published' => true])->toApi();
        }
        return response()->json($out, 201);
    }

    public function update(Request $r, GalleryItem $item)
    {
        $d = $r->validate([
            'category' => 'sometimes|string|max:40',
            'caption_en' => 'sometimes|nullable|string|max:300',
            'caption_ar' => 'sometimes|nullable|string|max:300',
            'published' => 'sometimes|boolean',
        ]);
        $item->update($d);
        return response()->json($item->toApi());
    }

    public function destroy(GalleryItem $item, MediaService $media)
    {
        $media->delete($item->path);
        $item->delete();
        return response()->json(['ok' => true]);
    }

    // Body: { order: [id, id, ...] }
    public function reorder(Request $r)
    {
        $r->validate(['order' => 'required|array', 'order.*' => 'integer']);
        foreach ($r->input('order') as $i => $id) {
            GalleryItem::where('id', $id)->update(['sort' => $i]);
        }
        return response()->json(['ok' => true]);
    }
}
