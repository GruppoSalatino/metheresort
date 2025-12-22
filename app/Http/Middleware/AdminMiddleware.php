<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        // 1. Verifica se l'utente è autenticato
        if (!Auth::check()) {
            return redirect()->route('admin.login')->withErrors([
                'message' => 'Devi effettuare il login per accedere all\'area amministrativa.'
            ]);
        }

        // 2. Verifica se l'utente è un amministratore
        if (!Auth::user()->is_admin) {
            // Logout per sicurezza
            Auth::logout();
            
            // Invalida la sessione
            $request->session()->invalidate();
            $request->session()->regenerateToken();
            
            return redirect()->route('admin.login')->withErrors([
                'message' => 'Accesso negato. Solo gli amministratori possono accedere a questa area.'
            ]);
        }

        return $next($request);
    }
}