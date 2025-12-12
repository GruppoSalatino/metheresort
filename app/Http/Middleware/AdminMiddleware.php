<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        // Verifica se l'utente è autenticato e se è admin (usando la colonna creata prima)
        if (! auth()->check() || auth()->user()->is_admin != 1) {
            abort(403, 'Accesso negato.');
        }

        return $next($request);
    }
}
