<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        // 1. Verifica se l'admin è autenticato usando la guard 'admin'
        if (!Auth::guard('admin')->check()) {
            return redirect()->route('admin.login')->withErrors([
                'message' => 'Devi effettuare il login per accedere all\'area amministrativa.'
            ]);
        }

        // 2. Verifica se l'admin è attivo
        $admin = Auth::guard('admin')->user();
        if (!$admin->is_active) {
            Auth::guard('admin')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
            
            return redirect()->route('admin.login')->withErrors([
                'message' => 'Account disattivato. Contatta un super amministratore.'
            ]);
        }

        return $next($request);
    }
}