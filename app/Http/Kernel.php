<?php

namespace App\Http;

use Illuminate\Foundation\Http\Kernel as HttpKernel;

class Kernel extends HttpKernel
{
    protected $middlewareGroups = [
        'web' => [
            // altri middleware già presenti
            \App\Http\Middleware\SetLocale::class,
        ],
    ];
}