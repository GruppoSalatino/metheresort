<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\App;

class SetLocale
{
    public function handle($request, Closure $next)
    {
        $lang = $request->lang;

        if (in_array($lang, ['it', 'en', 'de', 'fr'])) {
            App::setLocale($lang);
        } else {
            App::setLocale(config('app.fallback_locale')); // fallback
        }

        return $next($request);
    }
}
