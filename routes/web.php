<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

Route::get('/Malvasia', function () {
    return Inertia::render('Villette/Malvasia');
})->name('Malvasia');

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

Route::get('/resort&spa', function () {
    return Inertia::render('Servizi/ResortSpa');
})->name('resort&spa');

// Altre pagine
Route::get('/contatti', function () {
    return Inertia::render('Contatti');
})->name('contatti');

Route::get('/faq', function () {
    return Inertia::render('FAQ');
})->name('faq');