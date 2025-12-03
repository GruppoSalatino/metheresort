<?php

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Route;

// ============================
// HOME
// ============================
Route::get('/it/home', function () {
    App::setLocale('it');
    return view('home');
});

Route::get('/en/home', function () {
    App::setLocale('en');
    return view('home');
});

Route::get('/de/home', function () {
    App::setLocale('de');
    return view('home');
});

Route::get('/fr/home', function () {
    App::setLocale('fr');
    return view('home');
});

// ============================
// MALVASIA
// ============================
Route::get('/it/malvasia', function () {
    App::setLocale('it');
    return view('pages.Villette.malvasia');
});

Route::get('/en/malvasia', function () {
    App::setLocale('en');
    return view('pages.Villette.malvasia');
});

Route::get('/de/malvasia', function () {
    App::setLocale('de');
    return view('pages.Villette.malvasia');
});

Route::get('/fr/malvasia', function () {
    App::setLocale('fr');
    return view('pages.Villette.malvasia');
});

// ============================
// MINUTOLO
// ============================
Route::get('/it/minutolo', function () {
    App::setLocale('it');
    return view('pages.Villette.minutolo');
});

Route::get('/en/minutolo', function () {
    App::setLocale('en');
    return view('pages.Villette.minutolo');
});

Route::get('/de/minutolo', function () {
    App::setLocale('de');
    return view('pages.Villette.minutolo');
});

Route::get('/fr/minutolo', function () {
    App::setLocale('fr');
    return view('pages.Villette.minutolo');
});

// ============================
// VERDECA
// ============================
Route::get('/it/verdeca', function () {
    App::setLocale('it');
    return view('pages.Villette.verdeca');
});

Route::get('/en/verdeca', function () {
    App::setLocale('en');
    return view('pages.Villette.verdeca');
});

Route::get('/de/verdeca', function () {
    App::setLocale('de');
    return view('pages.Villette.verdeca');
});

Route::get('/fr/verdeca', function () {
    App::setLocale('fr');
    return view('pages.Villette.verdeca');
});

// ============================
// NEGROAMARO
// ============================
Route::get('/it/negroamaro', function () {
    App::setLocale('it');
    return view('pages.Villette.negroamaro');
});

Route::get('/en/negroamaro', function () {
    App::setLocale('en');
    return view('pages.Villette.negroamaro');
});

Route::get('/de/negroamaro', function () {
    App::setLocale('de');
    return view('pages.Villette.negroamaro');
});

Route::get('/fr/negroamaro', function () {
    App::setLocale('fr');
    return view('pages.Villette.negroamaro');
});

// ============================
// PRIMITIVO
// ============================
Route::get('/it/primitivo', function () {
    App::setLocale('it');
    return view('pages.Villette.primitivo');
});

Route::get('/en/primitivo', function () {
    App::setLocale('en');
    return view('pages.Villette.primitivo');
});

Route::get('/de/primitivo', function () {
    App::setLocale('de');
    return view('pages.Villette.primitivo');
});

Route::get('/fr/primitivo', function () {
    App::setLocale('fr');
    return view('pages.Villette.primitivo');
});

// ============================
// FAQ
// ============================
Route::get('/it/faq', function () {
    App::setLocale('it');
    return view('pages.faq');
});

Route::get('/en/faq', function () {
    App::setLocale('en');
    return view('pages.faq');
});

Route::get('/de/faq', function () {
    App::setLocale('de');
    return view('pages.faq');
});

Route::get('/fr/faq', function () {
    App::setLocale('fr');
    return view('pages.faq');
});

// ============================
// ABOUT
// ============================
Route::get('/it/about', function () {
    App::setLocale('it');
    return view('pages.about');
});

Route::get('/en/about', function () {
    App::setLocale('en');
    return view('pages.about');
});

Route::get('/de/about', function () {
    App::setLocale('de');
    return view('pages.about');
});

Route::get('/fr/about', function () {
    App::setLocale('fr');
    return view('pages.about');
});

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
