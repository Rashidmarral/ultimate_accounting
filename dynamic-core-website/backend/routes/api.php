<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\SiteController;
use App\Http\Controllers\Api\UploadController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

// ── Public
Route::get('/site', [SiteController::class, 'show']);
Route::post('/contact', [SiteController::class, 'contact'])->middleware('throttle:6,1');
Route::post('/careers', [SiteController::class, 'career'])->middleware('throttle:5,1');
Route::post('/quote', [SiteController::class, 'quote'])->middleware('throttle:6,1');
Route::post('/reviews', [SiteController::class, 'review'])->middleware('throttle:4,1');
Route::post('/admin/login', [AuthController::class, 'login'])->middleware('throttle:6,1');

// ── Admin (Bearer token). Roles: admin = everything · editor = content + gallery + inbox · sales = inbox only.
Route::prefix('admin')->middleware('admin')->group(function () {
    // any signed-in team member
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/password', [AuthController::class, 'password']);
    Route::get('/stats', [MessageController::class, 'stats']);

    // website content, media
    Route::middleware('role:admin,editor')->group(function () {
        Route::get('/content', [ContentController::class, 'show']);
        Route::put('/content', [ContentController::class, 'update']);
        Route::get('/gallery', [GalleryController::class, 'index']);
        Route::post('/gallery', [GalleryController::class, 'store']);
        Route::post('/gallery/reorder', [GalleryController::class, 'reorder']);
        Route::put('/gallery/{item}', [GalleryController::class, 'update']);
        Route::delete('/gallery/{item}', [GalleryController::class, 'destroy']);
        Route::post('/upload', [UploadController::class, 'store']);
        Route::post('/messages/{message}/testimonial', [MessageController::class, 'publishTestimonial']);
    });

    // inbox
    Route::middleware('role:admin,editor,sales')->group(function () {
        Route::get('/messages/export', [MessageController::class, 'export']);
        Route::get('/messages', [MessageController::class, 'index']);
        Route::patch('/messages/{message}', [MessageController::class, 'read']);
        Route::get('/messages/{message}/cv', [MessageController::class, 'cv']);
        Route::delete('/messages/{message}', [MessageController::class, 'destroy']);
    });

    // administrators only
    Route::middleware('role:admin')->group(function () {
        Route::get('/content/export', [ContentController::class, 'export']);
        Route::post('/content/import', [ContentController::class, 'import']);
        Route::delete('/content', [ContentController::class, 'reset']);
        Route::get('/users', [UserController::class, 'index']);
        Route::post('/users', [UserController::class, 'store']);
        Route::patch('/users/{user}', [UserController::class, 'update']);
        Route::delete('/users/{user}', [UserController::class, 'destroy']);
    });
});
