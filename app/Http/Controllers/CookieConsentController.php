<?php

namespace App\Http\Controllers;

use App\Models\CookieConsent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Auth;

class CookieConsentController extends Controller
{
    /**
     * Salva il consenso cookie (accesso pubblico)
     */
    public function track(Request $request)
    {
        // DEBUG: Logga la richiesta in arrivo
        \Log::info('=== COOKIE CONSENT REQUEST START ===');
        \Log::info('Headers:', $request->headers->all());
        \Log::info('Input data:', $request->all());
        \Log::info('User Agent: ' . ($request->userAgent() ?? 'NULL'));
        \Log::info('Session ID: ' . session()->getId());
        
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
            
            \Log::info('Validazione passata:', $validated);
            
            // Analizza User-Agent
            $userAgent = $request->userAgent() ?? 'Unknown';
            
            // Determina dispositivo e browser
            $deviceType = $this->detectDeviceType($userAgent);
            $browser = $this->detectBrowser($userAgent);
            
            \Log::info('Browser rilevato: ' . $browser);
            \Log::info('Device rilevato: ' . $deviceType);
            
            // Prepara i dati
            $data = [
                'session_id' => session()->getId(),
                'consent_type' => $validated['consent_type'],
                'preferences' => json_encode($validated['preferences']),
                'user_agent' => $userAgent,
                'browser' => $browser,
                'device_type' => $deviceType,
                'created_at' => now(),
                'updated_at' => now(),
            ];
            
            \Log::info('Dati preparati per il salvataggio:', $data);
            
            // Se l'utente è loggato, aggiungi user_id
            if (Auth::check()) {
                $data['user_id'] = Auth::id();
                \Log::info('Utente loggato, user_id: ' . Auth::id());
            }
            
            // Salva nel database
            \Log::info('Tentativo di salvataggio nel database...');
            $id = DB::table('cookie_consents')->insertGetId($data);
            
            \Log::info('Consenso salvato con ID: ' . $id);
            \Log::info('=== COOKIE CONSENT REQUEST END (SUCCESS) ===');
            
            return response()->json([
                'success' => true,
                'message' => 'Consenso salvato',
                'consent_id' => $id,
            ]);
            
        } catch (\Illuminate\Validation\ValidationException $e) {
            \Log::error('Errore di validazione: ', $e->errors());
            \Log::info('=== COOKIE CONSENT REQUEST END (VALIDATION ERROR) ===');
            return response()->json([
                'success' => false,
                'message' => 'Dati non validi',
                'errors' => $e->errors()
            ], 422);
            
        } catch (\Exception $e) {
            \Log::error('Errore nel salvataggio cookie: ' . $e->getMessage());
            \Log::error('File: ' . $e->getFile());
            \Log::error('Line: ' . $e->getLine());
            \Log::error('Trace: ' . $e->getTraceAsString());
            \Log::info('=== COOKIE CONSENT REQUEST END (EXCEPTION) ===');
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel salvataggio: ' . $e->getMessage(),
                'error_details' => [
                    'file' => $e->getFile(),
                    'line' => $e->getLine(),
                    'trace' => $e->getTrace()
                ]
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
            
            // Statistiche browser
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
            
            // Ultimi consensi
            $recentConsents = CookieConsent::latest()
                ->take(10)
                ->get()
                ->map(function ($consent) {
                    return [
                        'id' => $consent->id,
                        'type' => $consent->consent_type,
                        'type_label' => $this->getConsentTypeLabel($consent->consent_type),
                        'preferences' => $consent->preferences,
                        'browser' => $consent->browser ?? $this->detectBrowser($consent->user_agent),
                        'device_type' => $consent->device_type ?? $this->detectDeviceType($consent->user_agent),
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
     * Rileva il browser dall'User-Agent
     */
    private function detectBrowser($userAgent)
    {
        if (!$userAgent) return 'Unknown';
        
        $ua = strtolower($userAgent);
        
        if (strpos($ua, 'chrome') !== false && strpos($ua, 'edg') === false) return 'Chrome';
        if (strpos($ua, 'safari') !== false && strpos($ua, 'chrome') === false) return 'Safari';
        if (strpos($ua, 'firefox') !== false) return 'Firefox';
        if (strpos($ua, 'edge') !== false || strpos($ua, 'edg') !== false) return 'Edge';
        if (strpos($ua, 'opera') !== false || strpos($ua, 'opr') !== false) return 'Opera';
        if (strpos($ua, 'msie') !== false || strpos($ua, 'trident') !== false) return 'Internet Explorer';
        
        return 'Other';
    }
    
    /**
     * Rileva il tipo di dispositivo dall'User-Agent
     */
    private function detectDeviceType($userAgent)
    {
        if (!$userAgent) return 'Desktop';
        
        $ua = strtolower($userAgent);
        
        if (strpos($ua, 'mobile') !== false) return 'Mobile';
        if (strpos($ua, 'tablet') !== false) return 'Tablet';
        if (strpos($ua, 'ipad') !== false) return 'Tablet';
        if (strpos($ua, 'android') !== false && strpos($ua, 'mobile') === false) {
            // Android può essere sia mobile che tablet
            if (strpos($ua, 'tablet') !== false) return 'Tablet';
            return 'Mobile';
        }
        if (strpos($ua, 'iphone') !== false) return 'Mobile';
        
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