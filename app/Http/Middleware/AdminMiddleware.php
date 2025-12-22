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
        // Verifica admin con guard 'admin'
        if (!auth('admin')->check()) {
            return redirect()->route('admin.login')->withErrors([
                'message' => 'Devi effettuare il login per accedere all\'area amministrativa.'
            ]);
        }

        $user = auth('admin')->user();

        if (!$user->is_admin) {
            auth('admin')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return redirect()->route('admin.login')->withErrors([
                'message' => 'Accesso negato. Solo gli amministratori possono accedere a questa area.'
            ]);
        }

        return $next($request);
    }

}