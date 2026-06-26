<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use App\Models\User;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('admin:create {email} {password} {--name=Admin}', function () {
    $email = (string) $this->argument('email');
    $password = (string) $this->argument('password');
    $name = (string) $this->option('name');

    $user = User::query()->firstOrCreate(
        ['email' => $email],
        ['name' => $name, 'password' => $password]
    );

    $this->info("Admin user ready: {$user->email}");
})->purpose('Create an admin user');
