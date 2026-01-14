<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;

class TrackAdminActivity
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);
        
        if (Auth::check() && Auth::user()->is_admin) {
            $userId = Auth::id();
            
            // Memorizza ultima attività
            Cache::put('user-online-' . $userId, now(), now()->addMinutes(5));
            
            // Memorizza dettagli attività
            Cache::put('user-activity-' . $userId, [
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