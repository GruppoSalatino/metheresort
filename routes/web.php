<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

// Villette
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

// Servizi
Route::get('/ristorante', function () {
    return Inertia::render('Servizi/Ristorante');
});

Route::get('/eventi', function () {
    return Inertia::render('Servizi/Eventi');
});

Route::get('/resort&spa', function () {
    return Inertia::render('Servizi/ResortSpa');
});

// Altre pagine
Route::get('/contatti', function () {
    return Inertia::render('Contatti');
});

Route::get('/faq', function () {
    return Inertia::render('FAQ');
});
