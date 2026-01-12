<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Admin\AuthAdminController;
use App\Http\Controllers\Admin\DashboardAdminController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\CookieConsentController;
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

// Termini e Condizioni e Privacy Policy
Route::get('/terms-of-service', fn () => Inertia::render('TerminiECondizioni'));
Route::get('/privacy-policy', fn () => Inertia::render('PrivacyPolicy'))->name('privacy');

// --- UTENTI NORMALE ---
Route::get('/register', [AuthController::class, 'showRegisterForm'])->name('register');
Route::post('/register', [AuthController::class, 'register']);

Route::get('/login', [AuthController::class, 'showLoginForm'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Area privata utenti
Route::middleware('auth')->group(function () {
    Route::get('/area-privata', fn () => Inertia::render('Auth/AreaPrivata'))->name('user.area-privata');
});

// --- COOKIE CONSENT (PUBBLICO) ---
// Route::middleware(['web'])->group(function () {
//     // Route per salvare i consensi (accesso pubblico)
//     Route::post('/cookie-consent/track', [CookieConsentController::class, 'track']);
    
//     // Route API per compatibilità
//     Route::post('/api/cookie-consent/track', [CookieConsentController::class, 'track']);
// });

// --- ADMIN ---
// Login admin
Route::prefix('admin')->group(function () {
    Route::get('/login', [AuthAdminController::class, 'showLoginForm'])->name('admin.login');
    Route::post('/login', [AuthAdminController::class, 'login']);
});

// Area admin protetta
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    // Dashboard principale
    Route::get('/', [DashboardAdminController::class, 'index'])->name('dashboard');
    
    // Logout admin
    Route::post('/logout', [AuthAdminController::class, 'logout'])->name('logout');
    
    // API statistiche cookie
    Route::get('/cookie-stats/data', [CookieConsentController::class, 'getStats'])->name('cookie.stats.data');
    
    // Export dati cookie
    Route::get('/cookie-export', [CookieConsentController::class, 'export'])->name('cookie.export');
    
    // Gestione profilo
    Route::post('/profile/update', [ProfileController::class, 'update'])->name('profile.update');
    
    // Gestione utenti
    Route::prefix('users')->name('users.')->group(function () {
        Route::delete('/{user}', [UserController::class, 'destroy'])->name('destroy');
        Route::put('/{user}/promote', [UserController::class, 'promote'])->name('promote');
        Route::put('/{user}/demote', [UserController::class, 'demote'])->name('demote');
    });
    
    // Gestione eventi (ROUTE NUOVE DA AGGIUNGERE)
    Route::prefix('events')->name('events.')->group(function () {
        Route::get('/', [DashboardAdminController::class, 'getEvents'])->name('index');
        Route::post('/', [DashboardAdminController::class, 'storeEvent'])->name('store');
        // routes/web.php - Aggiungi questa route
        Route::get('/admin/fix-images', [DashboardAdminController::class, 'fixExistingImages']);
        Route::put('/{event}', [DashboardAdminController::class, 'updateEvent'])->name('update');
        Route::delete('/{event}', [DashboardAdminController::class, 'destroy'])->name('destroy'); // <-- IMPORTANTE
        Route::put('/{event}/restore', [DashboardAdminController::class, 'restore'])->name('restore');
        Route::delete('/{event}/force', [DashboardAdminController::class, 'forceDelete'])->name('forceDelete');
        Route::post('/empty-trash', [DashboardAdminController::class, 'emptyTrash'])->name('emptyTrash');
    });
    
    // Impostazioni
    Route::prefix('settings')->name('settings.')->group(function () {
        Route::get('/', [SettingsController::class, 'index'])->name('index');
        Route::post('/', [SettingsController::class, 'store'])->name('store');
    });
});