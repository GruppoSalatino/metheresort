<?php

namespace App\Http\Controllers;

use App\Models\CookieConsent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CookieConsentController extends Controller
{
    /**
     * Salva il consenso cookie
     */
    public function track(Request $request)
    {
        try {
            // Debug: log cosa arriva
            \Log::info('Cookie track request:', $request->all());
            
            $validated = $request->validate([
                'consent_type' => 'required|in:all,selected,rejected',
                'preferences' => 'required|array',
            ]);
            
            // Assicurati che le preferenze abbiano tutti i campi
            $preferences = $validated['preferences'];
            $preferences['necessary'] = $preferences['necessary'] ?? true;
            $preferences['analytics'] = $preferences['analytics'] ?? false;
            $preferences['marketing'] = $preferences['marketing'] ?? false;
            $preferences['preferences'] = $preferences['preferences'] ?? false;
            
            $userAgent = $request->userAgent() ?? 'Unknown';
            
            $consent = CookieConsent::create([
                'session_id' => session()->getId(),
                'consent_type' => $validated['consent_type'],
                'preferences' => $preferences,
                'user_agent' => $userAgent,
            ]);
            
            // Rileva browser e dispositivo
            $this->detectBrowserInfo($consent);
            $consent->save();
            
            return response()->json([
                'success' => true,
                'message' => 'Consenso salvato',
                'consent_id' => $consent->id,
            ]);
            
        } catch (\Exception $e) {
            \Log::error('Errore salvataggio cookie: ' . $e->getMessage());
            \Log::error('Trace: ' . $e->getTraceAsString());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel salvataggio',
                'debug' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }
    
    private function detectBrowserInfo($consent)
    {
        $ua = $consent->user_agent ?? '';
        
        // Browser detection
        if (stripos($ua, 'Chrome') !== false) $consent->browser = 'Chrome';
        elseif (stripos($ua, 'Firefox') !== false) $consent->browser = 'Firefox';
        elseif (stripos($ua, 'Safari') !== false && stripos($ua, 'Chrome') === false) $consent->browser = 'Safari';
        elseif (stripos($ua, 'Edge') !== false) $consent->browser = 'Edge';
        elseif (stripos($ua, 'Opera') !== false) $consent->browser = 'Opera';
        else $consent->browser = 'Altro';
        
        // Device type
        if (stripos($ua, 'Mobile') !== false) $consent->device_type = 'Mobile';
        elseif (stripos($ua, 'Tablet') !== false) $consent->device_type = 'Tablet';
        else $consent->device_type = 'Desktop';
    }
    
    /**
     * Statistiche per admin
     */
    public function getStats(Request $request)
    {
        // Verifica che l'utente sia admin
        if (!Auth::check() || !Auth::user()->is_admin) {
            return response()->json(['error' => 'Non autorizzato'], 403);
        }
        
        try {
            $period = $request->get('period', '7days');
            $days = $period === '30days' ? 30 : 7;
            
            $stats = $this->calculateStats($days);
            
            return response()->json([
                'success' => true,
                'stats' => $stats,
                'last_updated' => now()->toDateTimeString(),
            ]);
            
        } catch (\Exception $e) {
            \Log::error('Errore getStats: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel recupero statistiche',
                'debug' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }
    
    private function calculateStats($days = 7)
    {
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
            'daily_stats' => $this->getDailyStats($days),
            'recent_consents' => $this->getRecentConsents(10),
            'browser_stats' => $this->getBrowserStats(),
            'device_stats' => $this->getDeviceStats(),
            'today' => CookieConsent::whereDate('created_at', today())->count(),
            'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
            'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
        ];
    }
    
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