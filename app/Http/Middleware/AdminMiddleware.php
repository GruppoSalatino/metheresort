<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        if (!Auth::guard('admin')->check()) {
            return redirect()->route('admin.login')->withErrors([
                'message' => 'Devi effettuare il login per accedere all\'area admin.'
            ]);
        }

        if (!Auth::guard('admin')->user()->is_admin) {
            Auth::guard('admin')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return redirect()->route('admin.login')->withErrors([
                'message' => 'Accesso negato. Solo gli admin possono entrare.'
            ]);
        }

        return $next($request);
    }
}
