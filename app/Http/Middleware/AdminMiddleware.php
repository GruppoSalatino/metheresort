<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminMiddleware
{
    // public function handle(Request $request, Closure $next)
    // {
    //     if (!Auth::check()) {
    //         return redirect()->route('login');
    //     }

    //     if (Auth::user()->is_admin != 1) {
    //         abort(403, 'Accesso negato.');
    //     }

    //     return $next($request);
    // }
    public function handle(Request $request, Closure $next)
    {
        \Log::info('AdminMiddleware chiamato', [
            'url' => $request->url(),
            'authenticated' => Auth::check(),
            'user_id' => Auth::id(),
            'is_admin' => Auth::check() ? Auth::user()->is_admin : 'guest'
        ]);

        if (!Auth::check()) {
            \Log::warning('User non autenticato - redirect login');
            return redirect()->route('login');
        }

        if (Auth::user()->is_admin != 1) {
            \Log::error('Accesso negato - user non admin', [
                'user_id' => Auth::id(),
                'email' => Auth::user()->email
            ]);
            abort(403, 'Accesso negato.');
        }

        \Log::info('Accesso admin autorizzato');
        return $next($request);
    }
}
