<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AdminCreate extends Command
{
    protected $signature = 'admin:create {email} {--name=Administrator} {--password=}';
    protected $description = 'Create (or reset the password of) the website admin user';

    public function handle(): int
    {
        $password = $this->option('password') ?: Str::password(14, symbols: false);
        $u = User::updateOrCreate(
            ['email' => $this->argument('email')],
            ['name' => $this->option('name'), 'password' => $password]
        );
        $u->forceFill(['role' => 'admin', 'active' => true])->save();
        $this->info('Admin ready.');
        $this->line('  Email:    ' . $this->argument('email'));
        $this->line('  Password: ' . $password);
        return self::SUCCESS;
    }
}
