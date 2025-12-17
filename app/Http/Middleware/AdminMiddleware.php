<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        if (!Auth::check()) {
            return redirect()->route('login'); // se non loggato, reindirizza al login
        }

        if (!Auth::user()->is_admin) {
            abort(403, 'Accesso non autorizzato.'); // se loggato ma non admin, blocca
        }

        return $next($request);
    }
}
