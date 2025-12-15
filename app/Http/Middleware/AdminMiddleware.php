<?php

// namespace App\Http\Middleware;

// use Closure;
// use Illuminate\Http\Request;
// use Illuminate\Support\Facades\Auth;

// class AdminMiddleware
// {
//     public function handle(Request $request, Closure $next)
//     {
//         if (!Auth::check()) {
//             return redirect()->route('login');
//         }

//         if (Auth::user()->is_admin != 1) {
//             abort(403, 'Accesso negato.');
//         }

//         return $next($request);
//     }
// }

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        // Debug
        \Log::info('AdminMiddleware chiamato', [
            'url' => $request->url(),
            'inertia' => $request->header('X-Inertia'),
            'authenticated' => Auth::check()
        ]);

        if (!Auth::check()) {
            // Se è una richiesta Inertia, restituisci un redirect Inertia-compatible
            if ($request->header('X-Inertia')) {
                \Log::info('Inertia redirect to login');
                return Inertia::location(route('login'));
            }
            
            \Log::info('Standard redirect to login');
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
