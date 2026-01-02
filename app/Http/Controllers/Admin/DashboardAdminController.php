<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CookieConsent;
use App\Models\User; // AGGIUNGI
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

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
                ],
            ],
        ]);
    }

    private function getCookieStats()
    {
        // Assicurati che questa funzione restituisca TUTTI i campi:
        return [
            'total' => CookieConsent::count(),
            'by_type' => [
                'all' => CookieConsent::where('consent_type', 'all')->count(),
                'selected' => CookieConsent::where('consent_type', 'selected')->count(),
                'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
            ],
            'preferences_stats' => [
                'analytics' => CookieConsent::whereJsonContains('preferences->analytics', true)->count(),
                'marketing' => CookieConsent::whereJsonContains('preferences->marketing', true)->count(),
                'preferences' => CookieConsent::whereJsonContains('preferences->preferences', true)->count(),
            ],
            // AGGIUNGI QUESTO - mancava nel tuo codice:
            'recent_stats' => $this->getRecentStats(7),
            'recent_consents' => $this->getRecentConsents(10),
            'today' => CookieConsent::whereDate('created_at', today())->count(),
            'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
            'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
        ];
    }

    // Aggiungi queste funzioni mancanti:
    private function getRecentStats($days = 7)
    {
        $stats = [];
        for ($i = 0; $i < $days; $i++) {
            $date = now()->subDays($i)->format('Y-m-d');
            $dayStats = CookieConsent::whereDate('created_at', $date)
                ->selectRaw('consent_type, COUNT(*) as count')
                ->groupBy('consent_type')
                ->get()
                ->pluck('count', 'consent_type');

            $stats[] = [
                'date' => $date,
                'total' => $dayStats->sum(),
                'by_type' => [
                    'all' => $dayStats['all'] ?? 0,
                    'selected' => $dayStats['selected'] ?? 0,
                    'rejected' => $dayStats['rejected'] ?? 0,
                ],
            ];
        }

        return array_reverse($stats);
    }

    private function getRecentConsents($limit = 10)
    {
        return CookieConsent::latest()
            ->take($limit)
            ->get()
            ->map(function ($consent) {
                return [
                    'id' => $consent->id,
                    'type' => $consent->consent_type,
                    'type_label' => $this->getConsentTypeLabel($consent->consent_type),
                    'preferences' => $consent->preferences,
                    'ip_address' => $consent->ip_address,
                    'page_url' => $consent->page_url,
                    'created_at' => $consent->created_at->format('d/m/Y H:i'),
                ];
            });
    }

    private function getConsentTypeLabel($type)
    {
        $labels = [
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto',
        ];

        return $labels[$type] ?? $type;
    }
}
