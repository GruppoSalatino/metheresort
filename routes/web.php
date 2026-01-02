<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Admin\AuthAdminController;
use App\Http\Controllers\Admin\ForgotPasswordController;
use App\Http\Controllers\Admin\DashboardAdminController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// --- PAGINE PUBBLICHE ---
Route::get('/', fn () => Inertia::render('Welcome'))->name('home');

// Villette
Route::get('/malvasia', fn () => Inertia::render('Villette/Malvasia'));
Route::get('/minutolo', fn () => Inertia::render('Villette/Minutolo'));
Route::get('/verdeca', fn () => Inertia::render('Villette/Verdeca'));
Route::get('/negroamaro', fn () => Inertia::render('Villette/Negroamaro'));
Route::get('/primitivo', fn () => Inertia::render('Villette/Primitivo'));

// Servizi
Route::get('/ristorante-bar', fn () => Inertia::render('Servizi/RistoranteBar'))->name('ristorante-bar');
Route::get('/ristorante-bar/menu', fn () => Inertia::render('Servizi/Menu'))->name('menu');
Route::get('/eventi', fn () => Inertia::render('Servizi/Eventi'));
Route::get('/resort-spa', fn () => Inertia::render('Servizi/ResortSpa'));

// Contatti e FAQ
Route::get('/contatti', fn () => Inertia::render('Contatti'));
Route::get('/faq', fn () => Inertia::render('FAQ'));

// --- UTENTI NORMALE ---
// Registrazione e Login (solo per guest)
Route::middleware('guest')->group(function () {
    Route::get('/register', [AuthController::class, 'showRegisterForm'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);

    Route::get('/login', [AuthController::class, 'showLoginForm'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
});

// Logout (solo per autenticati)
Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
    
    // Area privata utenti
    Route::get('/area-privata', fn () => Inertia::render('Auth/AreaPrivata'))
        ->name('user.area-privata');
});

// --- ADMIN - LOGIN E RECUPERO PASSWORD ---
Route::prefix('admin')->name('admin.')->group(function () {
    // Login admin
    Route::get('/login', [AuthAdminController::class, 'showLoginForm'])->name('login');
    Route::post('/login', [AuthAdminController::class, 'login']);
    
    // Recupero password admin (accessibile senza login)
    Route::get('/forgot-password', [ForgotPasswordController::class, 'showLinkRequestForm'])
        ->name('password.request');
    
    Route::post('/forgot-password', [ForgotPasswordController::class, 'sendResetLinkEmail'])
        ->name('password.email');
    
    Route::get('/reset-password/{token}', [ForgotPasswordController::class, 'showResetForm'])
        ->name('password.reset');
    
    Route::post('/reset-password', [ForgotPasswordController::class, 'reset'])
        ->name('password.update');
});

// --- ADMIN AREA PROTETTA ---
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    // Dashboard principale
    Route::get('/', [DashboardAdminController::class, 'index'])->name('dashboard');
    Route::get('/dashboard', [DashboardAdminController::class, 'index'])->name('dashboard.alt');
    
    // Statistiche
    Route::get('/stats', [DashboardAdminController::class, 'stats'])->name('stats');
    
    // Logout admin
    Route::post('/logout', [AuthAdminController::class, 'logout'])->name('logout');
    
    // Gestione profilo
    Route::post('/profile/update', [ProfileController::class, 'update'])->name('profile.update');
    
    // Gestione utenti
    Route::prefix('users')->name('users.')->group(function () {
        Route::delete('/{user}', [UserController::class, 'destroy'])->name('destroy');
        Route::put('/{user}/promote', [UserController::class, 'promote'])->name('promote');
        Route::put('/{user}/demote', [UserController::class, 'demote'])->name('demote');
    });
    
    // Impostazioni
    Route::prefix('settings')->name('settings.')->group(function () {
        Route::get('/', [SettingsController::class, 'index'])->name('index');
        Route::post('/', [SettingsController::class, 'store'])->name('store');
    });
});