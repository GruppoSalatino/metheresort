<?php

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

Route::get('/malvasia', function () {
    return view('pages.Villette.malvasia');
});

// routes/web.php
Route::get('/lang/{locale}/welcome', function ($locale) {
    if (! in_array($locale, ['it', 'en', 'de', 'fr'])) {
        $locale = 'it';
    }
    App::setLocale($locale);
    $translations = trans('welcome');

    return response()->json($translations);
});

Route::get('/lang/{locale}/villette', function ($locale) {
    if (! in_array($locale, ['it', 'en', 'de', 'fr'])) {
        $locale = 'it';
    }
    App::setLocale($locale);
    $translations = trans('villette');

    return response()->json($translations);
});

Route::get('/faq', function () {
    return view('pages.faq');
})->name('faq');

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
