<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\Admin\AuthAdminController;
use App\Http\Controllers\Admin\DashboardAdminController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\ProfileController;

/*
|--------------------------------------------------------------------------
| PAGINE PUBBLICHE
|--------------------------------------------------------------------------
*/

// Route di fallback richiesta da Laravel
Route::get('/login', function () {
    return redirect()->route('login-user');
})->name('login');

Route::get('/', fn () => Inertia::render('Welcome'))->name('home');

// Villette
Route::get('/malvasia', fn () => Inertia::render('Villette/Malvasia'));
Route::get('/minutolo', fn () => Inertia::render('Villette/Minutolo'));
Route::get('/verdeca', fn () => Inertia::render('Villette/Verdeca'));
Route::get('/negroamaro', fn () => Inertia::render('Villette/Negroamaro'));
Route::get('/primitivo', fn () => Inertia::render('Villette/Primitivo'));

// Servizi
Route::get('/ristorante-bar', fn () => Inertia::render('Servizi/RistoranteBar'));
Route::get('/eventi', fn () => Inertia::render('Servizi/Eventi'));
Route::get('/resort-spa', fn () => Inertia::render('Servizi/ResortSpa'));

// Contatti e FAQ
Route::get('/contatti', fn () => Inertia::render('Contatti'));
Route::get('/faq', fn () => Inertia::render('FAQ'));


/*
|--------------------------------------------------------------------------
| AUTH UTENTI
|--------------------------------------------------------------------------
*/

// Registrazione (solo guest)
Route::middleware('guest')->group(function () {
    Route::get('/register', [AuthController::class, 'showRegisterForm'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);

    Route::get('/login-user', [AuthController::class, 'showLoginForm'])->name('login-user');
    Route::post('/login-user', [AuthController::class, 'login']);
});

// Logout utente
Route::post('/logout-user', [AuthController::class, 'logout'])
    ->middleware('auth')
    ->name('logout-user');

// Area privata utente
Route::middleware('auth')->group(function () {
    Route::get('/area-privata', fn () => Inertia::render('Auth/AreaPrivata'))
        ->name('user.area-privata');
});


/*
|--------------------------------------------------------------------------
| AUTH ADMIN
|--------------------------------------------------------------------------
*/

// Login admin (solo guest)
Route::middleware('guest')->prefix('admin')->group(function () {
    Route::get('/login', [AuthAdminController::class, 'showLoginForm'])
        ->name('admin.login');

    Route::post('/login', [AuthAdminController::class, 'login']);
});


/*
|--------------------------------------------------------------------------
| AREA ADMIN PROTETTA
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {

        // Dashboard
        Route::get('/', [DashboardAdminController::class, 'index'])
            ->name('dashboard');

        // Statistiche
        Route::get('/stats', [DashboardAdminController::class, 'stats'])
            ->name('stats');

        // Logout admin
        Route::post('/logout', [AuthAdminController::class, 'logout'])
            ->name('logout');

        // Profilo admin
        Route::post('/profile/update', [ProfileController::class, 'update'])
            ->name('profile.update');

        // Gestione utenti
        Route::prefix('users')->name('users.')->group(function () {
            Route::delete('/{user}', [UserController::class, 'destroy'])
                ->name('destroy');

            Route::put('/{user}/promote', [UserController::class, 'promote'])
                ->name('promote');

            Route::put('/{user}/demote', [UserController::class, 'demote'])
                ->name('demote');
        });

        // Impostazioni
        Route::prefix('settings')->name('settings.')->group(function () {
            Route::get('/', [SettingsController::class, 'index'])
                ->name('index');

            Route::post('/', [SettingsController::class, 'store'])
                ->name('store');
        });
    });
