<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', function (Blueprint $t) {
            $t->string('api_token', 64)->nullable()->unique();
        });

        Schema::create('settings', function (Blueprint $t) {
            $t->id();
            $t->string('key')->unique();
            $t->longText('value')->nullable();
            $t->timestamps();
        });

        Schema::create('gallery_items', function (Blueprint $t) {
            $t->id();
            $t->string('path');
            $t->string('category', 40)->default('other');
            $t->string('caption_en', 300)->nullable();
            $t->string('caption_ar', 300)->nullable();
            $t->unsignedInteger('sort')->default(0);
            $t->boolean('published')->default(true);
            $t->timestamps();
        });

        Schema::create('messages', function (Blueprint $t) {
            $t->id();
            $t->string('name', 150);
            $t->string('email', 190)->nullable();
            $t->string('phone', 60)->nullable();
            $t->text('message');
            $t->string('ip', 64)->nullable();
            $t->timestamp('read_at')->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('messages');
        Schema::dropIfExists('gallery_items');
        Schema::dropIfExists('settings');
        Schema::table('users', fn (Blueprint $t) => $t->dropColumn('api_token'));
    }
};
