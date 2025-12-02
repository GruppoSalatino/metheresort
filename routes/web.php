<?php

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LocaleController;

Route::get('/', function () {
    return view('home');
});

Route::get('/malvasia', function () {
    return view('pages.Villette.malvasia');
});

Route::get('locale/{lang}', [LocaleController::class, 'setLocale'])->name('locale.switch');

Route::get('/test-lang', function() {
    $lines = trans('messages');
    dd($lines);
});


// Route::get('/faq', function () {
//     return view('faq');
// })->name('faq');

// Route::get('/malvasia', function () {
//     return view('malvasia');
// });

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
