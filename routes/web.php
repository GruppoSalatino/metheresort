// routes/web.php
<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

// Route per le villette
Route::get('/malvasia', function () {
    return Inertia::render('Villette/Malvasia');
});

Route::get('/minutolo', function () {
    return Inertia::render('Villette/Minutolo'); // Crea questo componente
});

Route::get('/verdeca', function () {
    return Inertia::render('Villette/Verdeca'); // Crea questo componente
});

Route::get('/negroamaro', function () {
    return Inertia::render('Villette/Negroamaro'); // Crea questo componente
});

Route::get('/primitivo', function () {
    return Inertia::render('Villette/Primitivo'); // Crea questo componente
});