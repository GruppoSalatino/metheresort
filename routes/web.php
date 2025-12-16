<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// --- PAGINE PUBBLICHE ---
Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

// Villette
Route::get('/malvasia', fn () => Inertia::render('Malvasia'));
Route::get('/minutolo', fn () => Inertia::render('Minutolo'));
Route::get('/verdeca', fn () => Inertia::render('Verdeca'));
Route::get('/negroamaro', fn () => Inertia::render('Negroamaro'));
Route::get('/primitivo', fn () => Inertia::render('Primitivo'));

// Servizi
Route::get('/ristorante', fn () => Inertia::render('Servizi/Ristorante'));
Route::get('/eventi', fn () => Inertia::render('Servizi/Eventi'));
Route::get('/resort-spa', fn () => Inertia::render('Servizi/ResortSpa'));

// Contatti e FAQ
Route::get('/contatti', fn () => Inertia::render('Contatti'));
Route::get('/faq', fn () => Inertia::render('FAQ'));

// Pagina login
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');

// Azione login
Route::post('/login', [AuthController::class, 'login']);

// Logout
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

Route::middleware(['auth'])->group(function () {
    Route::get('/admin', fn () => Inertia::render('Admin/DashboardAdmin'));
});


// // --- AUTENTICAZIONE ---
// Route::middleware('guest')->group(function () {
//     Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
//     Route::post('/login', [AuthController::class, 'login']);

//     Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
//     Route::post('/register', [AuthController::class, 'register']);
// });

// // --- LOGOUT ---
// Route::post('/logout', [AuthController::class, 'logout'])
//     ->middleware('auth')
//     ->name('logout');

// // --- AREA ADMIN (SOLO ADMIN AUTENTICATO) ---
// Route::middleware(['auth', 'admin'])->prefix('admin')->group(function () {
//     Route::get('/', fn () => Inertia::render('Admin/DashboardAdmin'))
//         ->name('admin.dashboard');
// });
