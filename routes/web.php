<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

// Gruppo di rotte con prefisso lingua
Route::group(['prefix' => '{lang}', 'middleware' => 'setlocale'], function () {

    Route::get('/malvasia', function () {
        return view('pages.Villette.malvasia');
    });

    Route::get('/minutolo', function () {
        return view('pages.Villette.minutolo');
    });

    Route::get('/verdeca', function () {
        return view('pages.Villette.verdeca');
    });

    Route::get('/negroamaro', function () {
        return view('pages.Villette.negroamaro');
    });

    Route::get('/primitivo', function () {
        return view('pages.Villette.primitivo');
    });

    Route::get('/faq', function () {
        return view('pages.faq');
    });
});

Route::get('/', [App\Http\Controllers\HomeController::class, 'index'])->name('home');

// Route::get('/faq', function () {
//     return view('faq');
// })->name('faq');

// Route::get('/malvasia', function () {
//     return view('malvasia');
// });