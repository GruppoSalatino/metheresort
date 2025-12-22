<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;

class Authenticate extends Middleware
{
    protected function redirectTo($request): ?string
    {
        if (! $request->expectsJson()) {

            // Se stai entrando nell'area admin
            if ($request->is('admin/*') || $request->is('admin')) {
                return route('admin.login');
            }

            // Login utenti normali
            return route('login-user');
        }

        return null;
    }
}
