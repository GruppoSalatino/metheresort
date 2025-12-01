<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

Route::get('/login', function () {
    return view('login');
});

Route::get('/locale/{lang}', function ($lang) {
    session(['app_locale' => $lang]);   // salva la lingua scelta
    app()->setLocale($lang);            // imposta la lingua
    return redirect()->back();          // torna alla pagina dove eri
})->name('locale.switch');

// Route::get('/faq', function () {
//     return view('faq');
// })->name('faq');

// Route::get('/malvasia', function () {
//     return view('malvasia');
// });

// Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
