<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;

class DashboardAdminController extends Controller
{
    public function index()
    {
        $users = User::select('id', 'name', 'email', 'is_admin', 'email_verified_at', 'created_at', 'updated_at')
            ->orderBy('created_at', 'desc')
            ->get();
        
        // Recupera le impostazioni dalla cache o usa valori di default
        $settings = [
            'site_name' => Cache::get('site_name', config('app.name', 'Admin Panel')),
            'admin_email' => Cache::get('admin_email', auth()->user()->email),
            'timezone' => Cache::get('timezone', config('app.timezone', 'UTC')),
            'email_notifications' => Cache::get('email_notifications', true),
            'items_per_page' => Cache::get('items_per_page', 10),
            'maintenance_mode' => Cache::get('maintenance_mode', false),
        ];
        
        return Inertia::render('Admin/DashboardAdmin', [
            'users' => $users,
            'settings' => $settings,
            'auth' => [
                'user' => [
                    'id' => auth()->id(),
                    'name' => auth()->user()->name,
                    'email' => auth()->user()->email,
                    'is_admin' => auth()->user()->is_admin,
                ]
            ]
        ]);
    }
    
    // Opzionale: aggiungi metodo per statistiche
    public function stats()
    {
        $stats = [
            'total_users' => User::count(),
            'admin_users' => User::where('is_admin', true)->count(),
            'verified_users' => User::whereNotNull('email_verified_at')->count(),
            'new_users_today' => User::whereDate('created_at', today())->count(),
        ];
        
        return response()->json($stats);
    }
}