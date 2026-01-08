<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\CookieConsent;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class DashboardAdminController extends Controller
{
    public function index()
    {
        $users = User::select('id', 'name', 'email', 'is_admin', 'created_at', 'updated_at')
            ->orderBy('created_at', 'desc')
            ->get();
        
        $settings = [
            'site_name' => Cache::get('site_name', config('app.name', 'Admin Panel')),
            'admin_email' => Cache::get('admin_email', auth()->user()->email),
            'timezone' => Cache::get('timezone', config('app.timezone', 'UTC')),
            'items_per_page' => Cache::get('items_per_page', 10),
        ];
        
        return Inertia::render('Admin/DashboardAdmin', [
            'users' => $users,
            'settings' => $settings,
            'cookie_stats' => $cookieStats,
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
}