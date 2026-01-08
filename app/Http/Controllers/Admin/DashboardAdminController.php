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
        
        // Ottieni statistiche cookie COMPLETE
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
    
    // private function getCookieStats()
    // {
    //     // Se la tabella non esiste, ritorna statistiche vuote
    //     if (!Schema::hasTable('cookie_consents')) {
    //         return $this->getEmptyCookieStats();
    //     }
        
    //     try {
    //         $total = CookieConsent::count();
            
    //         return [
    //             'total' => $total,
    //             'today' => CookieConsent::whereDate('created_at', today())->count(),
    //             'yesterday' => CookieConsent::whereDate('created_at', today()->subDay())->count(),
    //             'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
    //             'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
    //             'by_type' => [
    //                 'all' => CookieConsent::where('consent_type', 'all')->count(),
    //                 'selected' => CookieConsent::where('consent_type', 'selected')->count(),
    //                 'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
    //             ],
    //             'preferences_stats' => [
    //                 'analytics' => CookieConsent::where('preferences->analytics', true)->count(),
    //                 'marketing' => CookieConsent::where('preferences->marketing', true)->count(),
    //                 'preferences' => CookieConsent::where('preferences->preferences', true)->count(),
    //             ],
    //             'daily_stats' => $this->getDailyStats(7),
    //             'recent_consents' => $this->getRecentConsentsWithDetails(10),
    //             'browser_stats' => $this->getBrowserStats(),
    //             'device_stats' => $this->getDeviceStats(),
    //             'last_updated' => now()->format('d/m/Y H:i:s'),
    //         ];
    //     } catch (\Exception $e) {
    //         \Log::error('Errore nel recupero statistiche cookie: ' . $e->getMessage());
    //         return $this->getEmptyCookieStats();
    //     }
    // }
    
    // private function getEmptyCookieStats()
    // {
    //     return [
    //         'total' => 0,
    //         'today' => 0,
    //         'yesterday' => 0,
    //         'last_7_days' => 0,
    //         'last_30_days' => 0,
    //         'by_type' => ['all' => 0, 'selected' => 0, 'rejected' => 0],
    //         'preferences_stats' => ['analytics' => 0, 'marketing' => 0, 'preferences' => 0],
    //         'daily_stats' => [],
    //         'recent_consents' => [],
    //         'browser_stats' => [],
    //         'device_stats' => [],
    //         'last_updated' => now()->format('d/m/Y H:i:s'),
    //     ];
    // }
    
    // private function getDailyStats($days = 7)
    // {
    //     $dailyStats = [];
    //     for ($i = $days - 1; $i >= 0; $i--) {
    //         $date = now()->subDays($i);
    //         $dateStr = $date->format('Y-m-d');
            
    //         $dayData = CookieConsent::whereDate('created_at', $dateStr)
    //             ->selectRaw('consent_type, COUNT(*) as count')
    //             ->groupBy('consent_type')
    //             ->get()
    //             ->pluck('count', 'consent_type');
            
    //         $dailyStats[] = [
    //             'date' => $dateStr,
    //             'label' => $date->format('d/m'),
    //             'day_name' => $this->getDayName($date),
    //             'total' => $dayData->sum(),
    //             'all' => $dayData['all'] ?? 0,
    //             'selected' => $dayData['selected'] ?? 0,
    //             'rejected' => $dayData['rejected'] ?? 0,
    //         ];
    //     }
        
    //     return $dailyStats;
    // }
    
    // private function getRecentConsentsWithDetails($limit = 10)
    // {
    //     return CookieConsent::latest()
    //         ->take($limit)
    //         ->get()
    //         ->map(function ($consent) {
    //             return [
    //                 'id' => $consent->id,
    //                 'type' => $consent->consent_type,
    //                 'type_label' => $this->getConsentTypeLabel($consent->consent_type),
    //                 'preferences' => $consent->preferences,
    //                 'browser' => $consent->browser ?: $this->detectBrowserFromUserAgent($consent->user_agent),
    //                 'device_type' => $consent->device_type ?: $this->detectDeviceFromUserAgent($consent->user_agent),
    //                 'created_at' => $consent->created_at->format('d/m/Y H:i'),
    //             ];
    //         });
    // }
    
    // private function getBrowserStats()
    // {
    //     $browserStats = CookieConsent::select('browser', DB::raw('COUNT(*) as count'))
    //         ->whereNotNull('browser')
    //         ->where('browser', '!=', '')
    //         ->groupBy('browser')
    //         ->orderBy('count', 'desc')
    //         ->limit(5)
    //         ->pluck('count', 'browser')
    //         ->toArray();
        
    //     // Se non ci sono browser, usa un array vuoto
    //     return empty($browserStats) ? [] : $browserStats;
    // }
    
    // private function getDeviceStats()
    // {
    //     $deviceStats = CookieConsent::select('device_type', DB::raw('COUNT(*) as count'))
    //         ->whereNotNull('device_type')
    //         ->where('device_type', '!=', '')
    //         ->groupBy('device_type')
    //         ->orderBy('count', 'desc')
    //         ->pluck('count', 'device_type')
    //         ->toArray();
        
    //     // Se non ci sono dispositivi, usa un array vuoto
    //     return empty($deviceStats) ? [] : $deviceStats;
    // }
    
    // private function detectBrowserFromUserAgent($userAgent)
    // {
    //     if (!$userAgent) return 'Unknown';
        
    //     $ua = strtolower($userAgent);
        
    //     if (strpos($ua, 'chrome') !== false && strpos($ua, 'edg') === false) return 'Chrome';
    //     if (strpos($ua, 'safari') !== false && strpos($ua, 'chrome') === false) return 'Safari';
    //     if (strpos($ua, 'firefox') !== false) return 'Firefox';
    //     if (strpos($ua, 'edge') !== false || strpos($ua, 'edg') !== false) return 'Edge';
    //     if (strpos($ua, 'opera') !== false || strpos($ua, 'opr') !== false) return 'Opera';
    //     if (strpos($ua, 'msie') !== false || strpos($ua, 'trident') !== false) return 'Internet Explorer';
        
    //     return 'Other';
    // }
    
    // private function detectDeviceFromUserAgent($userAgent)
    // {
    //     if (!$userAgent) return 'Desktop';
        
    //     $ua = strtolower($userAgent);
        
    //     if (strpos($ua, 'mobile') !== false) return 'Mobile';
    //     if (strpos($ua, 'tablet') !== false) return 'Tablet';
    //     if (strpos($ua, 'ipad') !== false) return 'Tablet';
    //     if (strpos($ua, 'android') !== false && strpos($ua, 'mobile') === false) {
    //         if (strpos($ua, 'tablet') !== false) return 'Tablet';
    //         return 'Mobile';
    //     }
    //     if (strpos($ua, 'iphone') !== false) return 'Mobile';
        
    //     return 'Desktop';
    // }
    
    // private function getDayName($date)
    // {
    //     $days = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
    //     return $days[$date->dayOfWeek] ?? $date->format('D');
    // }
    
    // private function getConsentTypeLabel($type)
    // {
    //     return [
    //         'all' => 'Accetta Tutto',
    //         'selected' => 'Personalizzato',
    //         'rejected' => 'Rifiuta Tutto'
    //     ][$type] ?? $type;
    // }
    
    // // Funzione mantenuta per compatibilità (non usata più)
    // private function getRecentStats($days)
    // {
    //     $stats = [];
        
    //     for ($i = $days - 1; $i >= 0; $i--) {
    //         $date = now()->subDays($i);
    //         $dateStr = $date->format('Y-m-d');
            
    //         $dayData = CookieConsent::whereDate('created_at', $dateStr)
    //             ->selectRaw('consent_type, COUNT(*) as count')
    //             ->groupBy('consent_type')
    //             ->get()
    //             ->pluck('count', 'consent_type');
            
    //         $stats[] = [
    //             'date' => $dateStr,
    //             'total' => $dayData->sum(),
    //             'by_type' => [
    //                 'all' => $dayData['all'] ?? 0,
    //                 'selected' => $dayData['selected'] ?? 0,
    //                 'rejected' => $dayData['rejected'] ?? 0,
    //             ]
    //         ];
    //     }
        
    //     return $stats;
    // }
    
    // // Funzione mantenuta per compatibilità (non usata più)
    // private function getRecentConsents($limit)
    // {
    //     return CookieConsent::with('user')
    //         ->latest()
    //         ->take($limit)
    //         ->get()
    //         ->map(function ($consent) {
    //             return [
    //                 'id' => $consent->id,
    //                 'type' => $consent->consent_type,
    //                 'type_label' => $this->getConsentTypeLabel($consent->consent_type),
    //                 'preferences' => $consent->preferences,
    //                 'user_name' => $consent->user?->name,
    //                 'user_email' => $consent->user?->email,
    //                 'created_at' => $consent->created_at->format('d/m/Y H:i'),
    //             ];
    //         });
    // }
}