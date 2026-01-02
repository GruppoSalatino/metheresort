<?php

namespace App\Http\Controllers;

use App\Models\CookieConsent;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;

class CookieConsentController extends Controller
{
    /**
     * Salva il consenso cookie di un utente
     * ACCESSO PUBBLICO - chiunque può chiamare questa API
     */
    public function track(Request $request)
    {
        Log::info('Ricevuto consenso cookie', [
            'ip' => $request->ip(),
            'user_agent' => substr($request->userAgent() ?? '', 0, 200),
            'data' => $request->all(),
        ]);
        
        try {
            // Validazione dati
            $validated = $request->validate([
                'consent_type' => 'required|in:all,selected,rejected',
                'preferences' => 'required|array',
                'preferences.necessary' => 'boolean',
                'preferences.analytics' => 'boolean',
                'preferences.marketing' => 'boolean',
                'preferences.preferences' => 'boolean',
                'page_url' => 'nullable|string|max:500'
            ]);
            
            // Prepara i dati per il salvataggio
            $consentData = [
                'session_id' => session()->getId(),
                'user_id' => Auth::id(), // NULL se utente non loggato
                'consent_type' => $validated['consent_type'],
                'preferences' => $validated['preferences'],
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'page_url' => $validated['page_url'] ?? $request->header('referer', '/'),
            ];
            
            // Crea il record
            $consent = CookieConsent::create($consentData);
            
            Log::info('Consenso cookie salvato', [
                'id' => $consent->id,
                'type' => $consent->consent_type,
                'user_id' => $consent->user_id,
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Preferenze cookie salvate',
                'consent_id' => $consent->id,
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore salvataggio cookie consent: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel salvataggio delle preferenze',
            ], 500);
        }
    }
    
    /**
     * Ottiene le statistiche cookie per il pannello admin
     * ACCESSO SOLO ADMIN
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
     * Export dati cookie (solo admin)
     */
    public function export(Request $request)
    {
        if (!Auth::check() || !Auth::user()->is_admin) {
            abort(403);
        }
        
        $format = $request->get('format', 'csv');
        $consents = CookieConsent::with('user')->latest()->get();
        
        if ($format === 'json') {
            return response()->json($consents);
        }
        
        // CSV export
        $filename = 'cookie-consents-' . date('Y-m-d') . '.csv';
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
        ];
        
        $callback = function() use ($consents) {
            $file = fopen('php://output', 'w');
            
            // Intestazioni
            fputcsv($file, [
                'ID', 'Data', 'Tipo Consenso', 'Utente', 'Email', 
                'Analytics', 'Marketing', 'Preferenze', 'IP', 
                'Pagina', 'Browser', 'Dispositivo'
            ]);
            
            // Dati
            foreach ($consents as $consent) {
                fputcsv($file, [
                    $consent->id,
                    $consent->created_at->format('d/m/Y H:i'),
                    $consent->consent_type_label,
                    $consent->user?->name ?? 'Guest',
                    $consent->user?->email ?? 'N/A',
                    $consent->preferences['analytics'] ? 'SI' : 'NO',
                    $consent->preferences['marketing'] ? 'SI' : 'NO',
                    $consent->preferences['preferences'] ? 'SI' : 'NO',
                    $consent->ip_address,
                    $consent->page_url,
                    $consent->browser ?? 'N/D',
                    $consent->device_type ?? 'N/D',
                ]);
            }
            
            fclose($file);
        };
        
        return response()->stream($callback, 200, $headers);
    }
    
    /**
     * Calcola tutte le statistiche
     */
    private function calculateStats($days = 7)
    {
        // Verifica che la tabella esista
        if (!\Schema::hasTable('cookie_consents')) {
            return $this->getEmptyStats();
        }
        
        return [
            // Totali
            'total' => CookieConsent::count(),
            'today' => CookieConsent::whereDate('created_at', today())->count(),
            'yesterday' => CookieConsent::whereDate('created_at', today()->subDay())->count(),
            'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
            'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
            
            // Per tipo
            'by_type' => [
                'all' => CookieConsent::where('consent_type', 'all')->count(),
                'selected' => CookieConsent::where('consent_type', 'selected')->count(),
                'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
            ],
            
            // Preferenze
            'preferences_stats' => [
                'analytics' => CookieConsent::where('preferences->analytics', true)->count(),
                'marketing' => CookieConsent::where('preferences->marketing', true)->count(),
                'preferences' => CookieConsent::where('preferences->preferences', true)->count(),
            ],
            
            // Ultimi consensi
            'recent_consents' => CookieConsent::with('user')
                ->latest()
                ->take(20)
                ->get()
                ->map(function ($consent) {
                    return [
                        'id' => $consent->id,
                        'user' => $consent->user ? [
                            'name' => $consent->user->name,
                            'email' => $consent->user->email,
                        ] : null,
                        'type' => $consent->consent_type,
                        'type_label' => $consent->consent_type_label,
                        'preferences' => $consent->preferences,
                        'formatted_preferences' => $this->formatPreferences($consent->preferences),
                        'ip_address' => $consent->ip_address,
                        'page_url' => $consent->page_url,
                        'created_at' => $consent->created_at->format('d/m/Y H:i'),
                        'created_at_raw' => $consent->created_at->toISOString(),
                    ];
                }),
            
            // Statistiche giornaliere
            'daily_stats' => $this->getDailyStats($days),
        ];
    }
    
    /**
     * Statistiche giornaliere per il grafico
     */
    private function getDailyStats($days)
    {
        $stats = [];
        
        for ($i = $days - 1; $i >= 0; $i--) {
            $date = now()->subDays($i);
            $dateStr = $date->format('Y-m-d');
            
            $dayStats = CookieConsent::whereDate('created_at', $dateStr)
                ->selectRaw('consent_type, COUNT(*) as count')
                ->groupBy('consent_type')
                ->get()
                ->pluck('count', 'consent_type');
            
            $stats[] = [
                'date' => $dateStr,
                'label' => $date->format('d/m'),
                'day_name' => $date->format('D'),
                'total' => $dayStats->sum(),
                'all' => $dayStats['all'] ?? 0,
                'selected' => $dayStats['selected'] ?? 0,
                'rejected' => $dayStats['rejected'] ?? 0,
            ];
        }
        
        return $stats;
    }
    
    /**
     * Formatta le preferenze per la visualizzazione
     */
    private function formatPreferences($prefs)
    {
        $labels = [];
        
        if ($prefs['analytics'] ?? false) $labels[] = 'Analitici';
        if ($prefs['marketing'] ?? false) $labels[] = 'Marketing';
        if ($prefs['preferences'] ?? false) $labels[] = 'Preferenze';
        
        return !empty($labels) ? implode(', ', $labels) : 'Solo Necessari';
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
            'recent_consents' => [],
            'daily_stats' => [],
        ];
    }
}