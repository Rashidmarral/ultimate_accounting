<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('messages', function (Blueprint $t) {
            $t->string('ref', 20)->nullable()->index()->after('id');
            $t->string('status', 20)->default('new')->after('type');
            $t->text('notes')->nullable()->after('details');
        });
        Schema::table('users', function (Blueprint $t) {
            $t->timestamp('token_expires_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('messages', fn (Blueprint $t) => $t->dropColumn(['ref', 'status', 'notes']));
        Schema::table('users', fn (Blueprint $t) => $t->dropColumn('token_expires_at'));
    }
};
