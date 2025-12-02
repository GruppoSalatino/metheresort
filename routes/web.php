<?php

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

Route::get('/malvasia', function () {
    return view('pages.Villette.malvasia');
});

Route::get('/locale/{lang}', function ($lang) {
    session(['app_locale' => $lang]);   // salva la lingua scelta
    App::setLocale($lang);              // imposta la lingua

    // Ritorna le traduzioni principali in JSON
    $translations = [
        'HOME' => __('HOME'),
        'LE_VILLETTE' => __('LE VILLETTE'),
        'FAQ' => __('F.A.Q.'),
        'welcome' => __('welcome'),
        'luxury_housing' => __('luxury_housing'),
        'description_about' => __('description_about'),
        'discover_more' => __('discover_more')
    ];

    return response()->json($translations);
})->name('locale.switch');



// Route::get('/faq', function () {
//     return view('faq');
// })->name('faq');

// Route::get('/malvasia', function () {
//     return view('malvasia');
// });

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
