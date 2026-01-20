<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Admin\AuthAdminController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\Admin\DashboardAdminController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\AdminOnlineStatusController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

// LOG INITIAL
Log::info('=== WEB.PHP LOADED ===', ['request' => request()->path()]);

// DEBUG ROUTE
Route::get('/debug-routes', function () {
    Log::info('Debug route hit', [
        'request_path' => request()->path(),
        'request_method' => request()->method(),
        'all_routes' => collect(Route::getRoutes())->map(fn($route) => [
            'uri' => $route->uri(),
            'methods' => $route->methods(),
            'action' => $route->getActionName()
        ])->toArray()
    ]);
    
    return response()->json([
        'status' => 'debug',
        'routes' => collect(Route::getRoutes())->map(fn($route) => [
            'uri' => $route->uri(),
            'methods' => $route->methods(),
            'action' => $route->getActionName()
        ])->values()->toArray(),
        'current_path' => request()->path(),
        'middleware' => Route::current() ? Route::current()->gatherMiddleware() : 'no route'
    ]);
});

// --- GRUPPO PRINCIPALE CON MIDDLEWARE WEB ---
Route::middleware('web')->group(function () {
    Log::info('Web middleware group entered', ['path' => request()->path()]);
    
    // --- PAGINE PUBBLICHE ---
    Route::get('/', function () {
        Log::info('Home route hit', ['path' => '/']);
        return Inertia::render('Welcome');
    })->name('home');
    
    // Villette
    Route::get('/malvasia', function () {
        Log::info('Malvasia route hit');
        return Inertia::render('Villette/Malvasia');
    });
    
    Route::get('/minutolo', function () {
        Log::info('Minutolo route hit');
        return Inertia::render('Villette/Minutolo');
    });
    
    Route::get('/verdeca', function () {
        Log::info('Verdeca route hit');
        return Inertia::render('Villette/Verdeca');
    });
    
    Route::get('/negroamaro', function () {
        Log::info('Negroamaro route hit');
        return Inertia::render('Villette/Negroamaro');
    });
    
    Route::get('/primitivo', function () {
        Log::info('Primitivo route hit');
        return Inertia::render('Villette/Primitivo');
    });
    
    // Servizi
    Route::get('/ristorante-bar', function () {
        Log::info('RistoranteBar route hit');
        return Inertia::render('Servizi/RistoranteBar');
    })->name('ristorante-bar');
    
    Route::get('/ristorante-bar/menu', function () {
        Log::info('Menu route hit');
        return Inertia::render('Servizi/Menu');
    })->name('menu');
    
    // Eventi Pubblici
    Route::get('/eventi', [EventController::class, 'index'])->name('eventi');
    Route::get('/eventi/{id}', [EventController::class, 'show'])->name('eventi.show');
    Route::get('/eventi/calendario', [EventController::class, 'calendar'])->name('eventi.calendar');
    Route::get('/api/eventi', [EventController::class, 'apiEvents']);
    Route::get('/eventi/export/ics', [EventController::class, 'exportIcs'])->name('eventi.export.ics');
    Route::get('/api/eventi/stats', [EventController::class, 'stats']);
    
    Route::get('/resort-spa', function () {
        Log::info('ResortSpa route hit');
        return Inertia::render('Servizi/ResortSpa');
    });
    
    // Contatti e FAQ
    Route::get('/contatti', function () {
        Log::info('Contatti route hit');
        return Inertia::render('Contatti');
    });
    
    Route::get('/faq', function () {
        Log::info('FAQ route hit');
        return Inertia::render('FAQ');
    });
    
    // Termini e Condizioni e Privacy Policy
    Route::get('/terms-of-service', function () {
        Log::info('Terms route hit');
        return Inertia::render('TerminiECondizioni');
    });
    
    Route::get('/privacy-policy', function () {
        Log::info('Privacy route hit');
        return Inertia::render('PrivacyPolicy');
    })->name('privacy');
    
    // --- UTENTI NORMALE ---
    Route::get('/register', [AuthController::class, 'showRegisterForm'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);
    
    Route::get('/login', [AuthController::class, 'showLoginForm'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
    
    // Area privata utenti
    Route::middleware('auth')->group(function () {
        Log::info('Auth middleware group entered', ['path' => request()->path()]);
        
        Route::get('/area-privata', function () {
            Log::info('Area privata route hit');
            return Inertia::render('Auth/AreaPrivata');
        })->name('user.area-privata');
    });
    
    // --- ADMIN - ROTTE PUBBLICHE ---
    Route::prefix('admin')->name('admin.')->group(function () {
        Log::info('Admin prefix group entered', ['path' => request()->path()]);
        
        // LOGIN (pubblica)
        Route::get('/login-admin', [AuthAdminController::class, 'showLoginForm'])->name('login');
        Route::post('/login-admin', [AuthAdminController::class, 'login'])->name('login.submit');
        
        // REGISTER (pubblica - chiunque può registrarsi)
        Route::get('/register-admin', [AuthAdminController::class, 'showRegisterForm'])->name('register');
        Route::post('/register-admin', [AuthAdminController::class, 'register'])->name('register.submit');
        
        // API DEBUG PUBBLICHE
        Route::get('/api/debug', [AdminOnlineStatusController::class, 'debug'])->name('api.debug');
    });
    
    // --- ADMIN - ROTTE PROTETTE (solo per admin autenticati) ---
    Route::middleware(['admin', \App\Http\Middleware\TrackAdminActivity::class])->prefix('admin')->name('admin.')->group(function () {
        Log::info('Admin protected group entered', ['path' => request()->path()]);
        
        // Dashboard
        Route::get('/dashboard', [DashboardAdminController::class, 'index'])->name('dashboard');
        
        // Logout
        Route::post('/logout', [AuthAdminController::class, 'logout'])->name('logout');
        
        // DEBUG
        Route::get('/check-events', [DashboardAdminController::class, 'checkEventsStatus'])->name('events.check');
        
        // Profilo
        Route::post('/profile/update', [ProfileController::class, 'update'])->name('profile.update');
        
        // API ONLINE STATUS (protette)
        Route::prefix('api')->name('api.')->group(function () {
            Route::get('/online-status', [AdminOnlineStatusController::class, 'getOnlineAdmins'])->name('online.status');
            Route::post('/heartbeat', [AdminOnlineStatusController::class, 'heartbeat'])->name('heartbeat');
            Route::get('/simple-status', [AdminOnlineStatusController::class, 'simpleStatus'])->name('simple.status');
        });
        
        // Gestione utenti normali
        Route::prefix('users')->name('users.')->group(function () {
            Route::delete('/{user}', [UserController::class, 'destroy'])->name('destroy');
            Route::put('/{user}/promote', [UserController::class, 'promote'])->name('promote');
            Route::put('/{user}/demote', [UserController::class, 'demote'])->name('demote');
            Route::get('/online-stats', [DashboardAdminController::class, 'getOnlineStats'])->name('online.stats');
        });
        
        // Gestione eventi
        Route::prefix('events')->name('events.')->group(function () {
            Route::get('/api', [DashboardAdminController::class, 'getEvents'])->name('api.index');
            Route::post('/', [DashboardAdminController::class, 'storeEvent'])->name('store');
            Route::put('/{event}', [DashboardAdminController::class, 'updateEvent'])->name('update');
            Route::delete('/{event}', [DashboardAdminController::class, 'destroy'])->name('destroy');
            Route::put('/{event}/restore', [DashboardAdminController::class, 'restore'])->name('restore');
            Route::delete('/{event}/force', [DashboardAdminController::class, 'forceDelete'])->name('forceDelete');
            Route::post('/empty-trash', [DashboardAdminController::class, 'emptyTrash'])->name('emptyTrash');
            Route::get('/fix-images', [DashboardAdminController::class, 'fixExistingImages'])->name('fix.images');
        });
        
        // Impostazioni
        Route::prefix('settings')->name('settings.')->group(function () {
            Route::get('/', [SettingsController::class, 'index'])->name('index');
            Route::post('/', [SettingsController::class, 'store'])->name('store');
        });
    });
    
    // --- ROTTE DI FALLBACK (404) ---
    Route::fallback(function () {
        $path = request()->path();
        $method = request()->method();
        $fullUrl = request()->fullUrl();
        
        Log::error('404 Fallback route triggered', [
            'path' => $path,
            'method' => $method,
            'full_url' => $fullUrl,
            'user_agent' => request()->header('User-Agent'),
            'referer' => request()->header('Referer'),
            'ip' => request()->ip(),
            'route_list' => collect(Route::getRoutes())->map(fn($route) => $route->uri())->toArray()
        ]);
        
        return Inertia::render('Errors/404', ['status' => 404]);
    })->where('any', '.*');
    
    Log::info('Web middleware group completed');
}); // Fine del middleware 'web'

Log::info('=== WEB.PHP COMPLETED ===');