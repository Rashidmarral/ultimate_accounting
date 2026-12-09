<?php

use App\Models\Setting;
use Illuminate\Support\Facades\Route;

// robots.txt – blocks the admin panel and points to the sitemap.
Route::get('/robots.txt', function () {
    $body = "User-agent: *\nDisallow: /admin\nDisallow: /api/\n\nSitemap: " . url('/sitemap.xml') . "\n";
    return response($body, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
});

// sitemap.xml – static pages + one URL per service (slugs follow what is saved in the admin panel).
Route::get('/sitemap.xml', function () {
    $pages = ['', 'about', 'services', 'projects', 'equipment', 'credentials', 'quote', 'contact', 'careers', 'review', 'privacy', 'terms'];
    $slugs = ['roads-highways', 'asphalt-paving', 'sidewalks-pavements', 'earthworks', 'infrastructure', 'road-supplies', 'road-maintenance', 'line-marking-safety', 'parking-yards', 'base-subbase', 'surface-treatment', 'equipment-rental'];
    $saved = Setting::getJson('content')['services']['items'] ?? null;
    if (is_array($saved) && count($saved)) {
        $found = array_values(array_filter(array_map(fn ($s) => $s['slug'] ?? null, $saved)));
        if ($found) $slugs = $found;
    }
    $urls = array_merge($pages, array_map(fn ($s) => "services/$s", $slugs));
    $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
    foreach ($urls as $u) {
        $xml .= '  <url><loc>' . e(url($u)) . '</loc><changefreq>monthly</changefreq><priority>' . ($u === '' ? '1.0' : '0.7') . "</priority></url>\n";
    }
    return response($xml . '</urlset>', 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
});

// Serve the React single-page website (built into public/app.html) for every page route.
Route::get('/{any?}', function () {
    $file = public_path('app.html');
    abort_unless(is_file($file), 404, 'Website build not found. Run: npm run build:deploy');
    // Fill the site address into social-preview and structured-data tags.
    $html = str_replace('__ORIGIN__', request()->getSchemeAndHttpHost(), file_get_contents($file));
    return response($html, 200, ['Content-Type' => 'text/html; charset=UTF-8', 'Cache-Control' => 'no-cache']);
})->where('any', '^(?!api/|uploads/|assets/).*$');
