<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Homepage
Route::get('/', function () {
    return Inertia::render('Welcome');
});

// Pagine delle villette
Route::get('/malvasia', function () {
    return Inertia::render('Villette/Malvasia');
});

Route::get('/minutolo', function () {
    return Inertia::render('Villette/Minutolo');
});

Route::get('/verdeca', function () {
    return Inertia::render('Villette/Verdeca');
});

Route::get('/negroamaro', function () {
    return Inertia::render('Villette/Negroamaro');
});

Route::get('/primitivo', function () {
    return Inertia::render('Villette/Primitivo');
});