<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Route;

class RouteServiceProvider extends ServiceProvider
{
    /**
     * Percorso di redirect dopo login
     */
    public const HOME = '/admin';

    /**
     * Bootstrap delle route
     */
    public function boot(): void
    {
        $this->configureRateLimiting();

        $this->routes(function () {
            Route::middleware('web')
                ->group(base_path('routes/web.php'));
        });
    }

    /**
     * Rate limiting personalizzato
     */
    protected function configureRateLimiting(): void
    {
        RateLimiter::for('admin-login', function (Request $request) {

            $key = strtolower($request->input('email')).'|'.$request->ip();

            return Limit::perMinutes(10, 5) // 5 tentativi ogni 10 minuti
                ->by($key)
                ->response(function () {
                    return back()->withErrors([
                        'toast' => 'Troppi tentativi. Riprova più tardi.',
                    ]);
                });
        });
    }
}
