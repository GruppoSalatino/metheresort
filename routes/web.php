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
// IMPORTANTE: Route accessibile a TUTTI, anche non autenticati
Route::middleware(['web'])->group(function () {
    // Aggiungi entrambe le route per compatibilità
    Route::post('/cookie-consent/track', [CookieConsentController::class, 'track']);
    Route::post('/api/cookie-consent/track', [CookieConsentController::class, 'track']);
    
    Route::get('/cookie-consent/stats', [CookieConsentController::class, 'stats']);
    Route::get('/api/cookie-consent/stats', [CookieConsentController::class, 'stats']);
});

// --- ADMIN ---
// Login admin
Route::prefix('admin')->group(function () {
    Route::get('/login', [AuthAdminController::class, 'showLoginForm'])->name('admin.login');
    Route::post('/login', [AuthAdminController::class, 'login']);
});

// Area admin protetta
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    // Dashboard principale con statistiche cookie
    Route::get('/', [DashboardAdminController::class, 'index'])->name('dashboard');
    Route::get('/dashboard', [DashboardAdminController::class, 'index'])->name('dashboard.alt');
    
    // API per statistiche cookie (solo admin)
    Route::get('/cookie-stats/data', [CookieConsentController::class, 'getStats'])
        ->name('cookie.stats.data');
    
    // Pagina dedicata statistiche cookie (opzionale)
    Route::get('/cookie-analytics', function () {
        return Inertia::render('Admin/CookieAnalytics');
    })->name('cookie.analytics');
    
    // Export dati cookie (solo admin)
    Route::get('/cookie-export', [CookieConsentController::class, 'export'])
        ->name('cookie.export');
    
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
