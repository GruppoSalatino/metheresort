<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;

class TrackAdminActivity
{
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);
        
        // Usa la guardia 'admin'
        if (Auth::guard('admin')->check()) {
            $admin = Auth::guard('admin')->user();
            $userId = $admin->id;
            
            // Memorizza ultima attività (usa 'admin-online-' per coerenza)
            Cache::put('admin-online-' . $userId, now(), now()->addMinutes(5));
            
            // Memorizza dettagli attività
            Cache::put('admin-activity-' . $userId, [
                'route' => $request->route() ? $request->route()->getName() : 'unknown',
                'method' => $request->method(),
                'timestamp' => now()->toISOString(),
                'ip' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'url' => $request->fullUrl()
            ], now()->addMinutes(10));
        }
        
        return $response;
    }
}