<?php

namespace App\Services;

use App\Models\CookieConsent;

class CookieAnalyticsService
{
    public function overview()
    {
        return [
            'total' => CookieConsent::count(),
            'today' => CookieConsent::today()->count(),
            'last_7_days' => CookieConsent::lastDays(7)->count(),
            'last_30_days' => CookieConsent::lastDays(30)->count(),
        ];
    }

    public function byType()
    {
        return [
            'all' => CookieConsent::where('consent_type', 'all')->count(),
            'selected' => CookieConsent::where('consent_type', 'selected')->count(),
            'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
        ];
    }

    public function preferences()
    {
        return [
            'analytics' => CookieConsent::where('preferences->analytics', true)->count(),
            'marketing' => CookieConsent::where('preferences->marketing', true)->count(),
            'preferences' => CookieConsent::where('preferences->preferences', true)->count(),
        ];
    }

    public function daily($days = 7)
    {
        $stats = [];

        for ($i = $days - 1; $i >= 0; $i--) {
            $date = now()->subDays($i);

            $counts = CookieConsent::whereDate('created_at', $date)
                ->selectRaw('consent_type, COUNT(*) as count')
                ->groupBy('consent_type')
                ->pluck('count', 'consent_type');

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

    public function recent($limit = 15)
    {
        return CookieConsent::with('user')
            ->latest()
            ->take($limit)
            ->get();
    }
}
