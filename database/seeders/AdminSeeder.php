<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use App\Models\Admin;

class AdminSeeder extends Seeder
{
    public function run()
    {
        Admin::create([
            'name' => 'Super Admin',
            'email' => 'admin123@gmail.com',
            'password' => Hash::make('metheresAdmin123'),
            'role' => 'admin',
            'is_super_admin' => true,
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        Admin::create([
            'name' => 'Admin',
            'email' => 'admin456@gmail.com',
            'password' => Hash::make('metheresAdmin456'),
            'role' => 'admin',
            'is_super_admin' => true,
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        
        // Altri admin di esempio (opzionale)
        Admin::create([
            'name' => 'Manager',
            'email' => 'manager@example.com',
            'password' => Hash::make('manager123'),
            'role' => 'manager',
            'is_super_admin' => false,
            'is_active' => true,
        ]);
    }
}