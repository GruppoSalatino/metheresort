<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\CookieConsent;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;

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
        
        // Statistiche cookie
        $cookieStats = $this->getCookieStats();
        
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
    
    private function getCookieStats()
    {
        // Se la tabella non esiste, ritorna statistiche vuote
        if (!Schema::hasTable('cookie_consents')) {
            return $this->getEmptyStats();
        }
        
        try {
            $total = CookieConsent::count();
            
            return [
                'total' => $total,
                'by_type' => [
                    'all' => CookieConsent::where('consent_type', 'all')->count(),
                    'selected' => CookieConsent::where('consent_type', 'selected')->count(),
                    'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
                ],
                'preferences_stats' => [
                    'analytics' => CookieConsent::where('preferences->analytics', true)->count(),
                    'marketing' => CookieConsent::where('preferences->marketing', true)->count(),
                    'preferences' => CookieConsent::where('preferences->preferences', true)->count(),
                ],
                'today' => CookieConsent::whereDate('created_at', today())->count(),
                'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
                'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
            ];
        } catch (\Exception $e) {
            return $this->getEmptyStats();
        }
    }
    
    private function getEmptyStats()
    {
        return [
            'total' => 0,
            'by_type' => ['all' => 0, 'selected' => 0, 'rejected' => 0],
            'preferences_stats' => ['analytics' => 0, 'marketing' => 0, 'preferences' => 0],
            'today' => 0,
            'last_7_days' => 0,
            'last_30_days' => 0,
        ];
    }
}