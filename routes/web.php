<?php

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Route;
// use App\Http\Controllers\LocaleController;

// Route::get('/', function () {
//     return view('home');
// });

// Route::get('/malvasia', function () {
//     return view('pages.Villette.malvasia');
// });

// Route::get('/locale/{lang}', function ($lang) {
//     session(['locale' => $lang]);
//     app()->setLocale($lang);
//     return redirect()->back();
// })->name('locale.switch');


// Route::get('/faq', function () {
//     return view('faq');
// })->name('faq');

// Route::get('/malvasia', function () {
//     return view('malvasia');
// });

$locales = ['it', 'en', 'de', 'fr'];

foreach ($locales as $locale) {
    Route::prefix($locale)->group(function () use ($locale) {
        Route::get('/', function () {
            return view('home');
        })->name($locale . '.home');

        Route::get('/malvasia', function () {
            return view('pages.Villette.malvasia');
        })->name($locale . '.malvasia');

        Route::get('/faq', function () {
            return view('pages.faq');
        })->name($locale . '.faq');
    });
}


Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
