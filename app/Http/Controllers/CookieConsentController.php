<?php

namespace App\Http\Controllers;

use App\Models\CookieConsent;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CookieConsentController extends Controller
{
    // Salva un nuovo consenso
    public function track(Request $request)
    {
        try {
            $validated = $request->validate([
                'consent_type' => 'required|in:all,selected,rejected',
                'preferences' => 'required|array',
                'preferences.necessary' => 'boolean',
                'preferences.analytics' => 'boolean',
                'preferences.marketing' => 'boolean',
                'preferences.preferences' => 'boolean',
                'page_url' => 'nullable|string'
            ]);
            
            $consent = CookieConsent::create([
                'session_id' => session()->getId(),
                'consent_type' => $validated['consent_type'],
                'preferences' => $validated['preferences'],
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'page_url' => $validated['page_url'] ?? $request->header('referer', '/')
            ]);
            
            \Log::info('Cookie consent saved', [
                'id' => $consent->id,
                'type' => $consent->consent_type,
                'ip' => $consent->ip_address
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Consenso salvato con successo',
                'consent_id' => $consent->id
            ]);
            
        } catch (\Exception $e) {
            \Log::error('Error saving cookie consent: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel salvataggio: ' . $e->getMessage()
            ], 500);
        }
    }
    
    // Pagina statistiche
    public function statsPage()
    {
        $stats = $this->getCompleteStats();
        
        return Inertia::render('Admin/CookieStats', [
            'stats' => $stats,
            'chart_data' => $this->getChartData(30)
        ]);
    }
    
    // API per dati statistici
    public function getStatsData(Request $request)
    {
        if (!auth()->check() || !auth()->user()->is_admin) {
            abort(403);
        }
        
        $period = $request->get('period', '7days');
        
        return response()->json([
            'success' => true,
            'data' => $this->getCompleteStats(),
            'chart' => $this->getChartData($period === '30days' ? 30 : 7)
        ]);
    }
    
    private function getCompleteStats()
    {
        return [
            'total' => CookieConsent::count(),
            'today' => CookieConsent::whereDate('created_at', today())->count(),
            'yesterday' => CookieConsent::whereDate('created_at', today()->subDay())->count(),
            'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
            'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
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
            'recent_consents' => CookieConsent::with('user')
                ->latest()
                ->limit(10)
                ->get()
                ->map(function ($consent) {
                    return [
                        'id' => $consent->id,
                        'type' => $consent->consent_type,
                        'type_label' => $this->getTypeLabel($consent->consent_type),
                        'preferences' => $consent->preferences,
                        'ip_address' => $consent->ip_address,
                        'user_agent' => substr($consent->user_agent ?? '', 0, 50),
                        'page_url' => $consent->page_url,
                        'created_at' => $consent->created_at->format('d/m/Y H:i'),
                        'created_at_raw' => $consent->created_at->toISOString(),
                    ];
                }),
            'daily_stats' => $this->getDailyStats(7),
        ];
    }
    
    private function getChartData($days = 30)
    {
        $data = [];
        $labels = [];
        
        for ($i = $days - 1; $i >= 0; $i--) {
            $date = now()->subDays($i)->format('Y-m-d');
            $labels[] = now()->subDays($i)->format('d/m');
            
            $stats = CookieConsent::whereDate('created_at', $date)
                ->selectRaw('consent_type, COUNT(*) as count')
                ->groupBy('consent_type')
                ->get()
                ->pluck('count', 'consent_type');
            
            $data[] = [
                'date' => $date,
                'all' => $stats['all'] ?? 0,
                'selected' => $stats['selected'] ?? 0,
                'rejected' => $stats['rejected'] ?? 0,
                'total' => $stats->sum(),
            ];
        }
        
        return [
            'labels' => $labels,
            'datasets' => [
                [
                    'label' => 'Accetta Tutto',
                    'data' => array_column($data, 'all'),
                    'backgroundColor' => '#28a745',
                ],
                [
                    'label' => 'Personalizzati',
                    'data' => array_column($data, 'selected'),
                    'backgroundColor' => '#ffc107',
                ],
                [
                    'label' => 'Rifiutati',
                    'data' => array_column($data, 'rejected'),
                    'backgroundColor' => '#dc3545',
                ],
            ]
        ];
    }
    
    private function getDailyStats($days)
    {
        $stats = [];
        
        for ($i = 0; $i < $days; $i++) {
            $date = now()->subDays($i);
            $dayStats = CookieConsent::whereDate('created_at', $date)
                ->selectRaw('consent_type, COUNT(*) as count')
                ->groupBy('consent_type')
                ->get()
                ->pluck('count', 'consent_type');
            
            $stats[] = [
                'date' => $date->format('Y-m-d'),
                'formatted_date' => $date->format('d/m'),
                'total' => $dayStats->sum(),
                'all' => $dayStats['all'] ?? 0,
                'selected' => $dayStats['selected'] ?? 0,
                'rejected' => $dayStats['rejected'] ?? 0,
            ];
        }
        
        return array_reverse($stats);
    }
    
    private function getTypeLabel($type)
    {
        return [
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto',
        ][$type] ?? $type;
    }
}