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
            
            // Determina dispositivo e browser
            $deviceType = $this->detectDeviceType($userAgent);
            $browser = $this->detectBrowser($userAgent);
            
            // Calcola scadenza GDPR: 6 mesi da oggi
            $expiresAt = now()->addMonths(6);
            
            // Prepara i dati
            $data = [
                'session_id' => session()->getId(),
                'consent_type' => $validated['consent_type'],
                'preferences' => json_encode($validated['preferences']),
                'user_agent' => $userAgent,
                'browser' => $browser,
                'device_type' => $deviceType,
                'expires_at' => $expiresAt, // NUOVO: campo scadenza
                'created_at' => now(),
                'updated_at' => now(),
            ];
            
            // Se l'utente è loggato, aggiungi user_id
            if (Auth::check()) {
                $data['user_id'] = Auth::id();
            }
            
            // Prima pulisci i consensi scaduti
            $this->cleanExpiredConsents();
            
            // Salva nel database
            $id = DB::table('cookie_consents')->insertGetId($data);
            
            return response()->json([
                'success' => true,
                'message' => 'Consenso salvato',
                'consent_id' => $id,
                'expires_at' => $expiresAt->format('Y-m-d H:i:s'),
                'expires_in_days' => 182 // 6 mesi in giorni
            ]);
            
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Dati non validi',
                'errors' => $e->errors()
            ], 422);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Errore nel salvataggio'
            ], 500);
        }
    }

    /**
     * Verifica se esiste un consenso valido per la sessione corrente
    */
    public function checkConsent(Request $request)
    {
        try {
            $sessionId = session()->getId();
            
            // Cerca consensi validi (non scaduti) per questa sessione
            $consent = DB::table('cookie_consents')
                ->where('session_id', $sessionId)
                ->where('expires_at', '>', now())
                ->latest()
                ->first();
            
            if ($consent) {
                return response()->json([
                    'has_consent' => true,
                    'consent_type' => $consent->consent_type,
                    'preferences' => json_decode($consent->preferences, true),
                    'expires_at' => $consent->expires_at,
                    'expires_in' => now()->diffInDays($consent->expires_at) . ' giorni'
                ]);
            }
            
            return response()->json([
                'has_consent' => false,
                'message' => 'Nessun consenso valido trovato'
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'has_consent' => false,
                'error' => 'Errore nel controllo consensi'
            ], 500);
        }
    }
    
    /**
     * Pulisce i consensi scaduti dal database
    */
    private function cleanExpiredConsents()
    {
        try {
            // Cancella i consensi scaduti da più di 6 mesi
            $deleted = DB::table('cookie_consents')
                ->where('expires_at', '<', now()->subMonths(6))
                ->delete();
                
            if ($deleted > 0) {
                \Log::info("Puliti $deleted consensi cookie scaduti");
            }
            
        } catch (\Exception $e) {
            \Log::error('Errore nella pulizia consensi scaduti: ' . $e->getMessage());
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
            
            // Statistiche browser - ASSICURATI CHE NON SIANO NULL
            $browserStats = CookieConsent::select('browser', DB::raw('COUNT(*) as count'))
                ->whereNotNull('browser')
                ->where('browser', '!=', '')
                ->groupBy('browser')
                ->orderBy('count', 'desc')
                ->limit(5)
                ->pluck('count', 'browser')
                ->toArray();
            
            // Se browser_stats è vuoto, aggiungi un valore di default
            if (empty($browserStats)) {
                $browserStats = ['Unknown' => $total];
            }
            
            // Statistiche dispositivo - ASSICURATI CHE NON SIANO NULL
            $deviceStats = CookieConsent::select('device_type', DB::raw('COUNT(*) as count'))
                ->whereNotNull('device_type')
                ->where('device_type', '!=', '')
                ->groupBy('device_type')
                ->orderBy('count', 'desc')
                ->pluck('count', 'device_type')
                ->toArray();
            
            // Se device_stats è vuoto, aggiungi un valore di default
            if (empty($deviceStats)) {
                // Prova a determinare dal database o usa default
                $mobileCount = CookieConsent::where('device_type', 'like', '%mobile%')->orWhere('device_type', 'like', '%Mobile%')->count();
                $desktopCount = CookieConsent::where('device_type', 'like', '%desktop%')->orWhere('device_type', 'like', '%Desktop%')->count();
                $tabletCount = CookieConsent::where('device_type', 'like', '%tablet%')->orWhere('device_type', 'like', '%Tablet%')->count();
                
                if ($mobileCount > 0 || $desktopCount > 0 || $tabletCount > 0) {
                    $deviceStats = [
                        'Desktop' => $desktopCount,
                        'Mobile' => $mobileCount,
                        'Tablet' => $tabletCount,
                    ];
                } else {
                    $deviceStats = ['Desktop' => $total];
                }
            }
            
            // Ultimi consensi con browser/device - ASSICURATI CHE CI SIANO
            $recentConsents = CookieConsent::latest()
                ->take(10)
                ->get()
                ->map(function ($consent) {
                    // Assicurati che browser e device_type non siano null
                    $browser = $consent->browser;
                    if (!$browser || $browser === '') {
                        $browser = $this->detectBrowser($consent->user_agent);
                    }
                    
                    $deviceType = $consent->device_type;
                    if (!$deviceType || $deviceType === '') {
                        $deviceType = $this->detectDeviceType($consent->user_agent);
                    }
                    
                    return [
                        'id' => $consent->id,
                        'type' => $consent->consent_type,
                        'type_label' => $this->getConsentTypeLabel($consent->consent_type),
                        'preferences' => $consent->preferences,
                        'browser' => $browser,
                        'device_type' => $deviceType,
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
            'browser_stats' => ['Unknown' => 0],
            'device_stats' => ['Desktop' => 0],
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