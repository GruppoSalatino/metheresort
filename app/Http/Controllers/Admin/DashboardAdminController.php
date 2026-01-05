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
            
            // AGGIUNTE: daily_stats, recent_consents, browser_stats, device_stats, last_updated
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
                'daily_stats' => $this->getDailyStats(7), // AGGIUNTO
                'recent_consents' => $this->getRecentConsents(10), // AGGIUNTO
                'browser_stats' => $this->getBrowserStats(), // AGGIUNTO
                'device_stats' => $this->getDeviceStats(), // AGGIUNTO
                'today' => CookieConsent::whereDate('created_at', today())->count(),
                'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
                'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
                'last_updated' => now()->format('d/m/Y H:i:s'), // AGGIUNTO
            ];
        } catch (\Exception $e) {
            return $this->getEmptyStats();
        }
    }
    
    private function getEmptyStats()
    {
        // AGGIUNTE: campi mancanti con valori vuoti
        return [
            'total' => 0,
            'by_type' => ['all' => 0, 'selected' => 0, 'rejected' => 0],
            'preferences_stats' => ['analytics' => 0, 'marketing' => 0, 'preferences' => 0],
            'daily_stats' => [], // AGGIUNTO
            'recent_consents' => [], // AGGIUNTO
            'browser_stats' => [], // AGGIUNTO
            'device_stats' => [], // AGGIUNTO
            'today' => 0,
            'last_7_days' => 0,
            'last_30_days' => 0,
            'last_updated' => now()->format('d/m/Y H:i:s'), // AGGIUNTO
        ];
    }
    
    // AGGIUNTE: Nuove funzioni helper
    
    private function getDailyStats($days)
    {
        $stats = [];
        
        for ($i = $days - 1; $i >= 0; $i--) {
            $date = now()->subDays($i);
            $dateStr = $date->format('Y-m-d');
            
            $dayData = CookieConsent::whereDate('created_at', $dateStr)
                ->selectRaw('consent_type, COUNT(*) as count')
                ->groupBy('consent_type')
                ->get()
                ->pluck('count', 'consent_type');
            
            $stats[] = [
                'date' => $dateStr,
                'label' => $date->format('d/m'),
                'day_name' => $this->getDayName($date),
                'total' => $dayData->sum(),
                'all' => $dayData['all'] ?? 0,
                'selected' => $dayData['selected'] ?? 0,
                'rejected' => $dayData['rejected'] ?? 0,
            ];
        }
        
        return $stats;
    }
    
    private function getRecentConsents($limit)
    {
        return CookieConsent::latest()
            ->take($limit)
            ->get()
            ->map(function ($consent) {
                return [
                    'id' => $consent->id,
                    'type' => $consent->consent_type,
                    'type_label' => $consent->consent_type_label,
                    'preferences' => $consent->preferences,
                    'browser' => $consent->browser ?? 'Sconosciuto',
                    'device_type' => $consent->device_type ?? 'Desktop',
                    'created_at' => $consent->created_at->format('d/m/Y H:i'),
                ];
            });
    }
    
    private function getBrowserStats()
    {
        return CookieConsent::selectRaw('browser, COUNT(*) as count')
            ->whereNotNull('browser')
            ->groupBy('browser')
            ->orderBy('count', 'desc')
            ->get()
            ->pluck('count', 'browser')
            ->toArray();
    }
    
    private function getDeviceStats()
    {
        return CookieConsent::selectRaw('device_type, COUNT(*) as count')
            ->whereNotNull('device_type')
            ->groupBy('device_type')
            ->get()
            ->pluck('count', 'device_type')
            ->toArray();
    }
    
    private function getDayName($date)
    {
        $days = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
        return $days[$date->dayOfWeek] ?? $date->format('D');
    }
}