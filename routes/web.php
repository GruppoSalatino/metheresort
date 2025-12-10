<?php

// use Illuminate\Support\Facades\Route;
// use Inertia\Inertia;

// Route::get('/', function () {
//     return Inertia::render('Welcome');
// })->name('home');

// Route::get('/malvasia', function () {
//     return Inertia::render('Villette/Malvasia');
// })->name('malvasia');

// Route::get('/minutolo', function () {
//     return Inertia::render('Villette/Minutolo');
// })->name('minutolo');

// Route::get('/verdeca', function () {
//     return Inertia::render('Villette/Verdeca');
// })->name('verdeca');

// Route::get('/negroamaro', function () {
//     return Inertia::render('Villette/Negroamaro');
// })->name('negroamaro');

// Route::get('/primitivo', function () {
//     return Inertia::render('Villette/Primitivo');
// })->name('primitivo');

// // Servizi
// Route::get('/ristorante', function () {
//     return Inertia::render('Servizi/Ristorante');
// })->name('ristorante');

// Route::get('/eventi', function () {
//     return Inertia::render('Servizi/Eventi');
// })->name('eventi');

// Route::get('/resortspa', function () {
//     return Inertia::render('Servizi/ResortSpa');
// })->name('resortspa');

// // Altre pagine
// Route::get('/contatti', function () {
//     return Inertia::render('Contatti');
// })->name('contatti');

// Route::get('/faq', function () {
//     return Inertia::render('FAQ');
// })->name('faq');


use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route per la homepage con gestione della lingua
Route::get('/{locale?}', function ($locale = 'it') {
    // Validazione della lingua
    $supportedLocales = ['it', 'en', 'de', 'fr'];
    if (!in_array($locale, $supportedLocales)) {
        $locale = 'it';
    }
    
    return Inertia::render('Welcome', [
        'currentLocale' => $locale,
        'supportedLocales' => $supportedLocales,
    ]);
})->name('home');

// Route per le villette (mantieni URL semplici)
Route::get('/{locale}/villa/{villa}', function ($locale, $villa) {
    $supportedLocales = ['it', 'en', 'de', 'fr'];
    $supportedVillas = ['malvasia', 'minutolo', 'verdeca', 'negroamaro', 'primitivo'];
    
    if (!in_array($locale, $supportedLocales)) $locale = 'it';
    if (!in_array($villa, $supportedVillas)) abort(404);
    
    return Inertia::render('Villette/' . ucfirst($villa), [
        'currentLocale' => $locale,
        'villaName' => $villa,
    ]);
})->name('villa.show');

// Route per i servizi
Route::get('/{locale}/servizio/{servizio}', function ($locale, $servizio) {
    $supportedLocales = ['it', 'en', 'de', 'fr'];
    $supportedServizi = ['ristorante', 'eventi', 'resortspa'];
    
    if (!in_array($locale, $supportedLocales)) $locale = 'it';
    if (!in_array($servizio, $supportedServizi)) abort(404);
    
    // Mappa i nomi dei componenti
    $componentMap = [
        'ristorante' => 'Ristorante',
        'eventi' => 'Eventi',
        'resortspa' => 'ResortSpa',
    ];
    
    return Inertia::render('Servizi/' . $componentMap[$servizio], [
        'currentLocale' => $locale,
        'servizioName' => $servizio,
    ]);
})->name('servizio.show');

// Route per contatti
Route::get('/{locale}/contatti', function ($locale) {
    $supportedLocales = ['it', 'en', 'de', 'fr'];
    if (!in_array($locale, $supportedLocales)) $locale = 'it';
    
    return Inertia::render('Contatti', [
        'currentLocale' => $locale,
    ]);
})->name('contatti');

// Route per FAQ
Route::get('/{locale}/faq', function ($locale) {
    $supportedLocales = ['it', 'en', 'de', 'fr'];
    if (!in_array($locale, $supportedLocales)) $locale = 'it';
    
    return Inertia::render('FAQ', [
        'currentLocale' => $locale,
    ]);
})->name('faq');

// Redirect dalla root alla homepage italiana
Route::get('/', function () {
    return redirect('/it');
});