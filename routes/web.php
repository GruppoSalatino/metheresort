<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PageController;

// Route con locale (prima gruppo)
Route::prefix('{locale}')->where(['locale' => 'it|en|de|fr'])->group(function () {
    
    // Homepage
    Route::get('/', [PageController::class, 'home'])->name('home');
    
    // Villette
    Route::get('/villa/{villa}', [PageController::class, 'villa'])
        ->whereIn('villa', ['malvasia','minutolo','verdeca','negroamaro','primitivo'])
        ->name('villa.show');
    
    // Servizi
    // Route::get('/servizio/{servizio}', [PageController::class, 'servizio'])
    //     ->whereIn('servizio', ['ristorante','eventi','resortspa'])
    //     ->name('servizio.show');
    
    // // Altre pagine
    // Route::get('/contatti', [PageController::class, 'contatti'])->name('contatti');
    // Route::get('/faq', [PageController::class, 'faq'])->name('faq');
});

// Route senza locale per compatibilità (redirect)
Route::get('/', function () {
    return redirect('/it');
});

Route::get('/{villa}', function ($villa) {
    return redirect("/it/villa/{$villa}");
})->whereIn('villa', ['malvasia','minutolo','verdeca','negroamaro','primitivo']);

// Route::get('/{servizio}', function ($servizio) {
//     return redirect("/it/servizio/{$servizio}");
// })->whereIn('servizio', ['ristorante','eventi','resortspa']);

// Route::get('/contatti', function () {
//     return redirect('/it/contatti');
// });

// Route::get('/faq', function () {
//     return redirect('/it/faq');
// });