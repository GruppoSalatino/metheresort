<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        // Controlla guard admin
        if (! Auth::guard('admin')->check()) {

            // Se sei loggato come utente normale ma non admin, logout e redirect
            if (Auth::guard('web')->check()) {
                Auth::guard('web')->logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();
            }

            return redirect()->route('admin.login')->withErrors([
                'message' => 'Devi effettuare il login come admin per accedere.',
            ]);
        }

        $user = Auth::guard('admin')->user();

        if (! $user->is_admin) {
            Auth::guard('admin')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return redirect()->route('admin.login')->withErrors([
                'message' => 'Accesso negato. Solo gli admin possono entrare.',
            ]);
        }

        return $next($request);
    }
}
