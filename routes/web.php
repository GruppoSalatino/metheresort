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

// --- AUTENTICAZIONE ---
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);

    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);
});

// --- LOGOUT ---
Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

// --- AREA ADMIN (SOLO ADMIN AUTENTICATO) ---
Route::middleware(['auth', 'admin'])->prefix('admin')->group(function () {
    Route::get('/', fn () => Inertia::render('Admin/DashboardAdmin'))
        ->name('admin.dashboard');
});

// Route di debug per testare l'autenticazione
Route::get('/api/user', function() {
    return response()->json([
        'authenticated' => Auth::check(),
        'user' => Auth::user() ? [
            'id' => Auth::user()->id,
            'email' => Auth::user()->email,
            'is_admin' => Auth::user()->is_admin,
            'created_at' => Auth::user()->created_at
        ] : null,
        'session_id' => session()->getId(),
        'session_data' => session()->all(),
        'headers' => [
            'x-inertia' => request()->header('X-Inertia'),
            'x-requested-with' => request()->header('X-Requested-With')
        ]
    ]);
});

// Route di debug per forzare login
Route::get('/debug-login', function() {
    Auth::loginUsingId(1); // Assumi che l'admin sia ID 1
    return redirect('/admin');
});


// --- AREA UTENTI AUTENTICATI ---
// Route::middleware('auth')->group(function () {

//     Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

//     Route::get('/area-privata', function () {
//         return Inertia::render('Auth/AreaPrivata');
//     })->name('area-privata');

//     Route::get('/profilo', function () {
//         return Inertia::render('User/Profile');
//     })->name('profilo');
// });

// // --- AREA ADMIN (Solo is_admin = 1) ---
// Route::middleware(['auth', 'admin'])->prefix('admin')->group(function () {
//     Route::get('/', function () {
//         return Inertia::render('Admin/DashboardAdmin');
//     })->name('admin.dashboard');
// });
