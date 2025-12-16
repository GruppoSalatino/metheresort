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
            'email' => 'admin@site.com',
            'password' => Hash::make('password123'), // scegli una password sicura
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
