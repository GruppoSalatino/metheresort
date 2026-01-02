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
        return Inertia::render('Admin/DashboardAdmin', [
            'users' => $this->getUsers(),
            'settings' => $this->getSettings(),
            'cookie_stats' => $this->getCookieStats(),
            'auth' => $this->getAuthUser(),
        ]);
    }

    /* =====================
     |  USERS
     ===================== */
    private function getUsers()
    {
        return User::select('id', 'name', 'email', 'is_admin', 'created_at')
            ->latest()
            ->get();
    }

    /* =====================
     |  SETTINGS
     ===================== */
    private function getSettings()
    {
        return [
            'site_name' => Cache::get('site_name', config('app.name')),
            'admin_email' => Cache::get('admin_email', auth()->user()->email),
            'timezone' => Cache::get('timezone', config('app.timezone')),
            'items_per_page' => Cache::get('items_per_page', 10),
        ];
    }

    /* =====================
     |  COOKIE STATS
     ===================== */
    private function getCookieStats()
    {
        if (!Schema::hasTable('cookie_consents')) {
            return $this->emptyCookieStats();
        }

        return Cache::remember('admin.cookie.stats', now()->addMinutes(5), function () {
            try {
                return [
                    'overview' => $this->getOverviewStats(),
                    'by_type' => $this->getByTypeStats(),
                    'preferences' => $this->getPreferencesStats(),
                    'daily' => $this->getDailyStats(7),
                    'recent' => $this->getRecentConsents(15),
                ];
            } catch (\Throwable $e) {
                \Log::error('Cookie stats error: ' . $e->getMessage());
                return $this->emptyCookieStats();
            }
        });
    }

    private function getOverviewStats()
    {
        return [
            'total' => CookieConsent::count(),
            'today' => CookieConsent::whereDate('created_at', today())->count(),
            'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
            'last_30_days' => CookieConsent::where('created_at', '>=', now()->subDays(30))->count(),
        ];
    }

    private function getByTypeStats()
    {
        return [
            'all' => CookieConsent::where('consent_type', 'all')->count(),
            'selected' => CookieConsent::where('consent_type', 'selected')->count(),
            'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
        ];
    }

    private function getPreferencesStats()
    {
        return [
            'analytics' => CookieConsent::where('preferences->analytics', true)->count(),
            'marketing' => CookieConsent::where('preferences->marketing', true)->count(),
            'preferences' => CookieConsent::where('preferences->preferences', true)->count(),
        ];
    }

    private function getDailyStats(int $days)
    {
        $stats = [];

        for ($i = $days - 1; $i >= 0; $i--) {
            $date = now()->subDays($i);

            $counts = CookieConsent::whereDate('created_at', $date)
                ->selectRaw('consent_type, COUNT(*) as total')
                ->groupBy('consent_type')
                ->pluck('total', 'consent_type');

            $stats[] = [
                'date' => $date->format('Y-m-d'),
                'label' => $date->format('d/m'),
                'all' => $counts['all'] ?? 0,
                'selected' => $counts['selected'] ?? 0,
                'rejected' => $counts['rejected'] ?? 0,
                'total' => $counts->sum(),
            ];
        }

        return $stats;
    }

    private function getRecentConsents(int $limit)
    {
        return CookieConsent::with('user:id,name,email')
            ->latest()
            ->limit($limit)
            ->get()
            ->map(fn ($c) => [
                'id' => $c->id,
                'type' => $c->consent_type,
                'type_label' => $this->consentLabel($c->consent_type),
                'preferences' => $c->preferences,
                'ip_address' => $c->ip_address,
                'page_url' => $c->page_url,
                'user_name' => $c->user?->name,
                'user_email' => $c->user?->email,
                'created_at' => $c->created_at->format('d/m/Y H:i'),
            ]);
    }

    private function emptyCookieStats()
    {
        return [
            'overview' => ['total' => 0, 'today' => 0, 'last_7_days' => 0, 'last_30_days' => 0],
            'by_type' => ['all' => 0, 'selected' => 0, 'rejected' => 0],
            'preferences' => ['analytics' => 0, 'marketing' => 0, 'preferences' => 0],
            'daily' => [],
            'recent' => [],
        ];
    }

    /* =====================
     |  AUTH
     ===================== */
    private function getAuthUser()
    {
        return [
            'user' => [
                'id' => auth()->id(),
                'name' => auth()->user()->name,
                'email' => auth()->user()->email,
                'is_admin' => auth()->user()->is_admin,
            ]
        ];
    }

    private function consentLabel(string $type): string
    {
        return match ($type) {
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto',
            default => ucfirst($type),
        };
    }
}
