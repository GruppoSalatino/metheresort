<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PageController;

// Homepage
Route::get('/', [PageController::class, 'home'])->name('home');

// Villette
Route::get('/{villa}', [PageController::class, 'villa'])
    ->whereIn('villa', ['malvasia','minutolo','verdeca','negroamaro','primitivo'])
    ->name('villa.show');

// Servizi
// Route::get('/{servizio}', [PageController::class, 'servizio'])
//     ->whereIn('servizio', ['ristorante','eventi','resortspa'])
//     ->name('servizio.show');

// Altre pagine
// Route::get('/contatti', [PageController::class, 'contatti'])->name('contatti');
// Route::get('/faq', [PageController::class, 'faq'])->name('faq');
