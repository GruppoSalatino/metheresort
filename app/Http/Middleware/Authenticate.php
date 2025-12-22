<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;
use Illuminate\Http\Request;

class Authenticate extends Middleware
{
    protected function redirectTo(Request $request): ?string
    {
        // 🔐 Area ADMIN
        if ($request->is('admin/*')) {
            return route('admin.login');
        }

        // 👤 Area UTENTE
        return route('login-user');
    }
}
