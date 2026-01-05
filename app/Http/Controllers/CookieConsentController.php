<?php

namespace App\Http\Controllers;

use App\Models\CookieConsent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Auth;
use Jenssegers\Agent\Agent;

class CookieConsentController extends Controller
{
    private $agent;
    
    public function __construct()
    {
        $this->agent = new Agent();
    }
    
    /**
     * Salva il consenso cookie (accesso pubblico)
     */
    public function track(Request $request)
    {
        try {
            // Validazione
            $validated = $request->validate([
                'consent_type' => 'required|in:all,selected,rejected',
                'preferences' => 'required|array',
                'preferences.necessary' => 'boolean',
                'preferences.analytics' => 'boolean',
                'preferences.marketing' => 'boolean',
                'preferences.preferences' => 'boolean',
            ]);
            
            // Analizza User-Agent
            $userAgent = $request->userAgent() ?? 'Unknown';
            $this->agent->setUserAgent($userAgent);
            
            // Determina dispositivo
            $deviceType = 'Desktop';
            if ($this->agent->isMobile()) {
                $deviceType = 'Mobile';
            } elseif ($this->agent->isTablet()) {
                $deviceType = 'Tablet';
            }
            
            // Determina browser
            $browser = $this->agent->browser();
            $browserVersion = $this->agent->version($browser);
            $browserFull = $browser . ($browserVersion ? ' ' . $browserVersion : '');
            
            // Prepara i dati
            $data = [
                'session_id' => session()->getId(),
                'consent_type' => $validated['consent_type'],
                'preferences' => json_encode($validated['preferences']),
                'user_agent' => $userAgent,
                'browser' => $browserFull,
                'device_type' => $deviceType,
                'ip_address' => $request->ip(),
                'created_at' => now(),
                'updated_at' => now(),
            ];
            
            // Se l'utente è loggato, aggiungi user_id
            if (Auth::check()) {
                $data['user_id'] = Auth::id();
            }
            
            // Salva nel database
            $id = DB::table('cookie_consents')->insertGetId($data);
            
            return response()->json([
                'success' => true,
                'message' => 'Consenso salvato',
                'consent_id' => $id,
            ]);
            
        } catch (\Exception $e) {
            \Log::error('Errore nel salvataggio cookie: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nel salvataggio'
            ], 500);
        }
    }
    
    /**
     * Ottiene le statistiche per il pannello admin
     */
    public function getStats(Request $request)
    {
        // Verifica che l'utente sia admin
        if (!Auth::check() || !Auth::user()->is_admin) {
            return response()->json(['error' => 'Non autorizzato'], 403);
        }
        
        $period = $request->get('period', '7days');
        $days = $period === '30days' ? 30 : 7;
        
        $stats = $this->calculateStats($days);
        
        return response()->json([
            'success' => true,
            'stats' => $stats,
            'last_updated' => now()->toDateTimeString(),
        ]);
    }
    
    /**
     * Calcola tutte le statistiche
     */
    private function calculateStats($days = 7)
    {
        // Se la tabella non esiste, ritorna statistiche vuote
        if (!Schema::hasTable('cookie_consents')) {
            return $this->getEmptyStats();
        }
        
        try {
            // Totali
            $total = CookieConsent::count();
            
            // Per tipo di consenso
            $byType = [
                'all' => CookieConsent::where('consent_type', 'all')->count(),
                'selected' => CookieConsent::where('consent_type', 'selected')->count(),
                'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
            ];
            
            // Preferenze attivate
            $preferencesStats = [
                'analytics' => CookieConsent::where('preferences->analytics', true)->count(),
                'marketing' => CookieConsent::where('preferences->marketing', true)->count(),
                'preferences' => CookieConsent::where('preferences->preferences', true)->count(),
            ];
            
            // Statistiche giornaliere
            $dailyStats = [];
            for ($i = $days - 1; $i >= 0; $i--) {
                $date = now()->subDays($i);
                $dateStr = $date->format('Y-m-d');
                
                $dayData = CookieConsent::whereDate('created_at', $dateStr)
                    ->selectRaw('consent_type, COUNT(*) as count')
                    ->groupBy('consent_type')
                    ->get()
                    ->pluck('count', 'consent_type');
                
                $dailyStats[] = [
                    'date' => $dateStr,
                    'label' => $date->format('d/m'),
                    'day_name' => $this->getDayName($date),
                    'total' => $dayData->sum(),
                    'all' => $dayData['all'] ?? 0,
                    'selected' => $dayData['selected'] ?? 0,
                    'rejected' => $dayData['rejected'] ?? 0,
                ];
            }
            
            // Statistiche browser (solo top 5)
            $browserStats = CookieConsent::select('browser', DB::raw('COUNT(*) as count'))
                ->whereNotNull('browser')
                ->where('browser', '!=', '')
                ->groupBy('browser')
                ->orderBy('count', 'desc')
                ->limit(5)
                ->pluck('count', 'browser')
                ->toArray();
            
            // Statistiche dispositivo
            $deviceStats = CookieConsent::select('device_type', DB::raw('COUNT(*) as count'))
                ->whereNotNull('device_type')
                ->where('device_type', '!=', '')
                ->groupBy('device_type')
                ->orderBy('count', 'desc')
                ->pluck('count', 'device_type')
                ->toArray();
            
            // Se device_type è vuoto, usa user_agent per determinare
            if (empty($deviceStats)) {
                $deviceStats = [
                    'Desktop' => CookieConsent::count(), // default
                ];
            }
            
            // Ultimi consensi con dettagli browser/device
            $recentConsents = CookieConsent::latest()
                ->take(10)
                ->get()
                ->map(function ($consent) {
                    return [
                        'id' => $consent->id,
                        'type' => $consent->consent_type,
                        'type_label' => $this->getConsentTypeLabel($consent->consent_type),
                        'preferences' => $consent->preferences,
                        'browser' => $this->cleanBrowserName($consent->browser),
                        'device_type' => $consent->device_type ?: $this->detectDeviceFromUserAgent($consent->user_agent),
                        'created_at' => $consent->created_at->format('d/m/Y H:i'),
                    ];
                });
            
            return [
                'total' => $total,
                'today' => CookieConsent::whereDate('created_at', today())->count(),
                'yesterday' => CookieConsent::whereDate('created_at', today()->subDay())->count(),
                'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
                'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
                'by_type' => $byType,
                'preferences_stats' => $preferencesStats,
                'daily_stats' => $dailyStats,
                'recent_consents' => $recentConsents,
                'browser_stats' => $browserStats,
                'device_stats' => $deviceStats,
                'last_updated' => now()->format('d/m/Y H:i:s'),
            ];
            
        } catch (\Exception $e) {
            \Log::error('Errore nel calcolo statistiche cookie: ' . $e->getMessage());
            return $this->getEmptyStats();
        }
    }
    
    /**
     * Pulisce il nome del browser
     */
    private function cleanBrowserName($browser)
    {
        if (!$browser) return 'Unknown';
        
        // Semplifica i nomi dei browser
        $browser = strtolower($browser);
        
        if (str_contains($browser, 'chrome')) return 'Chrome';
        if (str_contains($browser, 'firefox')) return 'Firefox';
        if (str_contains($browser, 'safari')) return 'Safari';
        if (str_contains($browser, 'edge')) return 'Edge';
        if (str_contains($browser, 'opera')) return 'Opera';
        if (str_contains($browser, 'ie') || str_contains($browser, 'internet explorer')) return 'Internet Explorer';
        
        return ucfirst($browser);
    }
    
    /**
     * Rileva dispositivo da user_agent
     */
    private function detectDeviceFromUserAgent($userAgent)
    {
        if (!$userAgent) return 'Desktop';
        
        $userAgent = strtolower($userAgent);
        
        if (str_contains($userAgent, 'mobile')) return 'Mobile';
        if (str_contains($userAgent, 'tablet')) return 'Tablet';
        if (str_contains($userAgent, 'android')) return 'Mobile';
        if (str_contains($userAgent, 'iphone')) return 'Mobile';
        if (str_contains($userAgent, 'ipad')) return 'Tablet';
        
        return 'Desktop';
    }
    
    /**
     * Statistiche vuote se non ci sono dati
     */
    private function getEmptyStats()
    {
        return [
            'total' => 0,
            'today' => 0,
            'yesterday' => 0,
            'last_7_days' => 0,
            'last_30_days' => 0,
            'by_type' => ['all' => 0, 'selected' => 0, 'rejected' => 0],
            'preferences_stats' => ['analytics' => 0, 'marketing' => 0, 'preferences' => 0],
            'daily_stats' => [],
            'recent_consents' => [],
            'browser_stats' => [],
            'device_stats' => [],
            'last_updated' => now()->format('d/m/Y H:i:s'),
        ];
    }
    
    /**
     * Nome del giorno della settimana
     */
    private function getDayName($date)
    {
        $days = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
        return $days[$date->dayOfWeek] ?? $date->format('D');
    }
    
    /**
     * Etichetta per tipo di consenso
     */
    private function getConsentTypeLabel($type)
    {
        return [
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto'
        ][$type] ?? $type;
    }
}