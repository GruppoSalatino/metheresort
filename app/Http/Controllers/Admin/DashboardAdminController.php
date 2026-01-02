<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\CookieConsent; // AGGIUNGI
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;

class DashboardAdminController extends Controller
{
    public function index()
    {
        $users = User::select('id', 'name', 'email', 'is_admin', 'created_at', 'updated_at')
            ->orderBy('created_at', 'desc')
            ->get();
        
        // Recupera le impostazioni dalla cache o usa valori di default
        $settings = [
            'site_name' => Cache::get('site_name', config('app.name', 'Admin Panel')),
            'admin_email' => Cache::get('admin_email', auth()->user()->email),
            'timezone' => Cache::get('timezone', config('app.timezone', 'UTC')),
            'items_per_page' => Cache::get('items_per_page', 10),
        ];
        
        // --- STATISTICHE COOKIE ---
        $cookieStats = $this->getCookieStats();
        
        return Inertia::render('Admin/DashboardAdmin', [
            'users' => $users,
            'settings' => $settings,
            'cookie_stats' => $cookieStats, // AGGIUNGI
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
        // Statistiche totali
        $total = CookieConsent::count();
        
        // Statistiche per tipo
        $byType = [
            'all' => CookieConsent::where('consent_type', 'all')->count(),
            'selected' => CookieConsent::where('consent_type', 'selected')->count(),
            'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
        ];
        
        // Statistiche preferenze
        $preferencesStats = [
            'analytics' => CookieConsent::whereJsonContains('preferences->analytics', true)->count(),
            'marketing' => CookieConsent::whereJsonContains('preferences->marketing', true)->count(),
            'preferences' => CookieConsent::whereJsonContains('preferences->preferences', true)->count(),
        ];
        
        // Statistiche recenti (ultimi 7 giorni)
        $recentStats = CookieConsent::selectRaw('DATE(created_at) as date, consent_type, COUNT(*) as count')
            ->where('created_at', '>=', now()->subDays(7))
            ->groupBy('date', 'consent_type')
            ->orderBy('date', 'desc')
            ->get()
            ->groupBy('date')
            ->map(function ($day) {
                return [
                    'date' => $day->first()->date,
                    'total' => $day->sum('count'),
                    'by_type' => $day->pluck('count', 'consent_type')->toArray()
                ];
            })
            ->values()
            ->take(7);
        
        // Ultimi consensi
        $recentConsents = CookieConsent::with('user')
            ->latest()
            ->take(10)
            ->get()
            ->map(function ($consent) {
                return [
                    'id' => $consent->id,
                    'type' => $consent->consent_type,
                    'type_label' => $consent->consent_type_label,
                    'preferences' => $consent->preferences,
                    'ip_address' => $consent->ip_address,
                    'page_url' => $consent->page_url,
                    'created_at' => $consent->created_at->format('d/m/Y H:i'),
                    'created_at_raw' => $consent->created_at,
                    'user_agent_short' => substr($consent->user_agent ?? '', 0, 50) . '...'
                ];
            });
        
        return [
            'total' => $total,
            'by_type' => $byType,
            'preferences_stats' => $preferencesStats,
            'recent_stats' => $recentStats,
            'recent_consents' => $recentConsents,
            'today' => CookieConsent::whereDate('created_at', today())->count(),
            'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
            'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
        ];
    }
}