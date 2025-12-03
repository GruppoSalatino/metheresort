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

// Rotta per cambiare lingua
Route::get('/locale/{lang}', function ($lang) {
    // Lista lingue disponibili
    $availableLocales = ['it', 'en', 'de', 'fr'];

    // Se la lingua richiesta è valida, la salvo in sessione
    if (in_array($lang, $availableLocales)) {
        session(['locale' => $lang]);
        app()->setLocale($lang);
    }

    // Torna alla pagina precedente
    return redirect()->back();
})->name('locale.switch');

Route::get('/locale/{lang}', [LocaleController::class, 'switch'])->name('locale.switch');


// Route::get('/faq', function () {
//     return view('faq');
// })->name('faq');

// Route::get('/malvasia', function () {
//     return view('malvasia');
// });

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
