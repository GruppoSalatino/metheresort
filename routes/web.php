<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// --- PAGINE PUBBLICHE ---
Route::get('/', fn() => Inertia::render('Welcome'))->name('home');

// Villette
Route::get('/malvasia', fn() => Inertia::render('Malvasia'));
Route::get('/minutolo', fn() => Inertia::render('Minutolo'));
Route::get('/verdeca', fn() => Inertia::render('Verdeca'));
Route::get('/negroamaro', fn() => Inertia::render('Negroamaro'));
Route::get('/primitivo', fn() => Inertia::render('Primitivo'));

// Servizi
Route::prefix('servizi')->group(function () {
    Route::get('/ristorante', fn() => Inertia::render('Servizi/Ristorante'));
    Route::get('/eventi', fn() => Inertia::render('Servizi/Eventi'));
    Route::get('/resort-spa', fn() => Inertia::render('Servizi/ResortSpa'));
});

// Info
Route::get('/contatti', fn() => Inertia::render('Contatti'));
Route::get('/faq', fn() => Inertia::render('FAQ'));

// --- AUTENTICAZIONE ---
Route::controller(AuthController::class)->group(function () {
    Route::get('/login', 'showLogin')->name('login');
    Route::post('/login', 'login');

    Route::get('/register', 'showRegister')->name('register');
    Route::post('/register', 'register');
});

// --- AREA UTENTI AUTENTICATI ---
Route::middleware('auth')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    Route::get('/area-privata', fn() => Inertia::render('Auth/AreaPrivata'))
        ->name('area-privata');

    Route::get('/profilo', fn() => Inertia::render('User/Profile'))
        ->name('profilo');
});

// --- AREA ADMIN ---
Route::middleware(['auth', 'admin'])
    ->prefix('admin')
    ->group(function () {
        Route::get('/', fn() => Inertia::render('Admin/DashboardAdmin'))
            ->name('admin.dashboard');
    });
