<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Homepage
Route::get('/', function () {
    return Inertia::render('Welcome');
});

// Malvasia Page
Route::get('/malvasia', function () {
    return Inertia::render('Villette/Malvasia');
});
