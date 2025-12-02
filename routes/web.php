<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

Route::get('/malvasia', function () {
    return view('pages.Villette.malvasia');
});

Route::get('/locale/{lang}', function ($lang) {
    session(['app_locale' => $lang]);
    return redirect()->back(); // torna alla pagina precedente
})->name('locale.switch');


// Route::get('/faq', function () {
//     return view('faq');
// })->name('faq');

// Route::get('/malvasia', function () {
//     return view('malvasia');
// });

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
