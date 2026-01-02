<?php

namespace App\Http\Controllers;

use App\Models\CookieConsent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class CookieConsentController extends Controller
{
    public function track(Request $request)
    {
        $validated = $request->validate([
            'consent_type' => 'required|in:all,selected,rejected',
            'preferences' => 'required|array',
            'preferences.necessary' => 'required|boolean',
            'preferences.analytics' => 'required|boolean',
            'preferences.marketing' => 'required|boolean',
            'preferences.preferences' => 'required|boolean',
            'page_url' => 'nullable|url'
        ]);
        
        try {
            $consent = CookieConsent::create([
                'session_id' => session()->getId(),
                'consent_type' => $validated['consent_type'],
                'preferences' => $validated['preferences'],
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'page_url' => $validated['page_url'] ?? url()->current()
            ]);
            
            Log::channel('cookies')->info('Cookie consent registered', [
                'consent_id' => $consent->id,
                'type' => $consent->consent_type,
                'ip' => $consent->ip_address,
                'url' => $consent->page_url
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Consenso registrato',
                'consent_id' => $consent->id
            ]);
            
        } catch (\Exception $e) {
            Log::channel('cookies')->error('Failed to save cookie consent', [
                'error' => $e->getMessage(),
                'data' => $validated
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel salvataggio'
            ], 500);
        }
    }
    
    public function stats(Request $request)
    {
        // Solo per admin
        if (!auth()->check() || !auth()->user()->is_admin) {
            abort(403);
        }
        
        $period = $request->get('period', '7days');
        
        $stats = [
            'total' => CookieConsent::count(),
            'today' => CookieConsent::whereDate('created_at', today())->count(),
            'last_7_days' => CookieConsent::where('created_at', '>=', now()->subDays(7))->count(),
            'by_type' => [
                'all' => CookieConsent::where('consent_type', 'all')->count(),
                'selected' => CookieConsent::where('consent_type', 'selected')->count(),
                'rejected' => CookieConsent::where('consent_type', 'rejected')->count(),
            ]
        ];
        
        return response()->json($stats);
    }
}