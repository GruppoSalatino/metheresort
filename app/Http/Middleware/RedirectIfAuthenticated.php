<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class RedirectIfAuthenticated
{
    public function handle(Request $request, Closure $next, ...$guards)
    {
        if (Auth::check()) {

            // ADMIN
            if (Auth::user()->is_admin) {
                return redirect()->route('admin.dashboard');
            }

            // UTENTE
            return redirect()->route('user.area-privata');
        }

        return $next($request);
    }
}
