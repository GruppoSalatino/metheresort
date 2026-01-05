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
            
            // Prepara i dati
            $data = [
                'session_id' => session()->getId(),
                'consent_type' => $validated['consent_type'],
                'preferences' => json_encode($validated['preferences']),
                'user_agent' => $request->userAgent() ?? 'Unknown',
                'created_at' => now(),
                'updated_at' => now(),
            ];
            
            // Salva nel database
            $id = DB::table('cookie_consents')->insertGetId($data);
            
            return response()->json([
                'success' => true,
                'message' => 'Consenso salvato',
                'consent_id' => $id,
            ]);
            
        } catch (\Exception $e) {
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
                    'user_agent' => $consent->user_agent,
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
            'last_updated' => now()->format('d/m/Y H:i:s'),
        ];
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
    
    /**
     * Export dati (solo admin)
     */
    public function export(Request $request)
    {
        if (!Auth::check() || !Auth::user()->is_admin) {
            abort(403);
        }
        
        $consents = CookieConsent::latest()->get();
        
        $filename = 'cookie-consents-' . date('Y-m-d') . '.csv';
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
        ];
        
        $callback = function() use ($consents) {
            $file = fopen('php://output', 'w');
            
            fputcsv($file, [
                'ID', 'Data', 'Tipo Consenso', 'Analytics', 'Marketing', 
                'Preferenze', 'Session ID', 'User Agent'
            ]);
            
            foreach ($consents as $consent) {
                fputcsv($file, [
                    $consent->id,
                    $consent->created_at->format('d/m/Y H:i'),
                    $consent->consent_type_label,
                    $consent->preferences['analytics'] ? 'SI' : 'NO',
                    $consent->preferences['marketing'] ? 'SI' : 'NO',
                    $consent->preferences['preferences'] ? 'SI' : 'NO',
                    $consent->session_id,
                    $consent->user_agent,
                ]);
            }
            
            fclose($file);
        };
        
        return response()->stream($callback, 200, $headers);
    }
}