<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Homepage
Route::get('/', function () {
    return Inertia::render('Welcome');
});

// Gruppo villette
Route::prefix('villette')->group(function () {
    Route::get('/malvasia', fn () => Inertia::render('Villette/Malvasia'));
    Route::get('/minutolo', fn () => Inertia::render('Villette/Minutolo'));
    Route::get('/verdeca', fn () => Inertia::render('Villette/Verdeca'));
    Route::get('/negroamaro', fn () => Inertia::render('Villette/Negroamaro'));
    Route::get('/primitivo', fn () => Inertia::render('Villette/Primitivo'));
});
