<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AdminSeeder extends Seeder
{
    public function run()
    {
        DB::table('users')->insert([
            'name' => 'Admin',
            'email' => 'metheres@admin.com',
            'password' => Hash::make('metheresAdmin'),
            'is_admin' => true, // indicato come admin
            'created_at' => now(),
            'updated_at' => now(),
        ]);

    }
}
