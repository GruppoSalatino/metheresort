<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Homepage
Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

// Pagine Villette
Route::get('/malvasia', function () {
    return Inertia::render('Villette/Malvasia');
})->name('malvasia');

Route::get('/minutolo', function () {
    return Inertia::render('Villette/Minutolo');
})->name('minutolo');

Route::get('/verdeca', function () {
    return Inertia::render('Villette/Verdeca');
})->name('verdeca');

Route::get('/negroamaro', function () {
    return Inertia::render('Villette/Negroamaro');
})->name('negroamaro');

Route::get('/primitivo', function () {
    return Inertia::render('Villette/Primitivo');
})->name('primitivo');

// Servizi
Route::get('/ristorante', function () {
    return Inertia::render('Servizi/Ristorante');
})->name('ristorante');

Route::get('/eventi', function () {
    return Inertia::render('Servizi/Eventi');
})->name('eventi');

Route::get('/resortspa', function () {
    return Inertia::render('Servizi/ResortSpa');
})->name('resortspa');

// Altre pagine
Route::get('/contatti', function () {
    return Inertia::render('Contatti');
})->name('contatti');

Route::get('/faq', function () {
    return Inertia::render('FAQ');
})->name('faq');
