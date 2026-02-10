<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Admin\AuthAdminController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\Admin\DashboardAdminController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\AdminOnlineStatusController;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

// --- PAGINE PUBBLICHE ---
Route::get('/', fn () => Inertia::render('Welcome'));
Route::get('/oasi-methe', fn () => Inertia::render('OasiMethe'));

// Villette
Route::get('/malvasia', fn () => Inertia::render('Villette/Malvasia'));
Route::get('/minutolo', fn () => Inertia::render('Villette/Minutolo'));
Route::get('/verdeca', fn () => Inertia::render('Villette/Verdeca'));
Route::get('/negroamaro', fn () => Inertia::render('Villette/Negroamaro'));
Route::get('/primitivo', fn () => Inertia::render('Villette/Primitivo'));

// Servizi
Route::get('/ristorante-bar', fn () => Inertia::render('Servizi/RistoranteBar'))->name('ristorante-bar');
Route::get('/ristorante-bar/menu', fn () => Inertia::render('Servizi/Menu'))->name('menu');

// Eventi Pubblici
Route::get('/eventi', [EventController::class, 'index'])->name('eventi');
Route::get('/eventi/{id}', [EventController::class, 'show'])->name('eventi.show');
Route::get('/eventi/calendario', [EventController::class, 'calendar'])->name('eventi.calendar');
Route::get('/api/eventi', [EventController::class, 'apiEvents']);
Route::get('/eventi/export/ics', [EventController::class, 'exportIcs'])->name('eventi.export.ics');
Route::get('/api/eventi/stats', [EventController::class, 'stats']);

Route::get('/resort-spa', fn () => Inertia::render('Servizi/ResortSpa'));
Route::get('/matrimoni', fn () => Inertia::render('Servizi/Matrimoni'));
Route::get('/piscina', fn () => Inertia::render('Servizi/Piscina'));

// Contatti e FAQ
Route::get('/contatti', fn () => Inertia::render('Contatti'));
Route::get('/faq', fn () => Inertia::render('FAQ'));

// Termini e Condizioni e Privacy Policy
Route::get('/terms-of-service', fn () => Inertia::render('TerminiECondizioni'));
Route::get('/privacy-policy', fn () => Inertia::render('PrivacyPolicy'))->name('privacy');

// --- CONTATTI VILLETTE ---
Route::prefix('api/contact')->group(function () {
    // Route specifiche per ogni villetta
    Route::post('/negroamaro', [ContactController::class, 'sendVillaInquiry']);
    Route::post('/malvasia', [ContactController::class, 'sendVillaInquiry']);
    Route::post('/primitivo', [ContactController::class, 'sendVillaInquiry']);
    Route::post('/minutolo', [ContactController::class, 'sendVillaInquiry']);
    Route::post('/verdeca', [ContactController::class, 'sendVillaInquiry']);
    
    // Route dinamica per tutte le villette
    Route::post('/villa/{villa}', [ContactController::class, 'sendVillaInquiry']);
    
    // API per ottenere la lista delle villette disponibili
    Route::get('/villas', [ContactController::class, 'getAvailableVillas']);
});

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
//     Route::post('/cookie-consent/track', [CookieConsentController::class, 'track']);
//     Route::post('/api/cookie-consent/track', [CookieConsentController::class, 'track']);
// });

// --- ADMIN - ROTTE PUBBLICHE ---
Route::prefix('admin')->name('admin.')->group(function () {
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
    
    // Contatti ricevuti (solo admin)
    Route::prefix('contacts')->name('contacts.')->group(function () {
        Route::get('/', function () {
            return Inertia::render('Admin/Contacts/Index');
        })->name('index');
        
        Route::get('/api', [ContactController::class, 'getInquiries'])->name('api.index');
        Route::get('/{id}', [ContactController::class, 'showInquiry'])->name('show');
        Route::put('/{id}/status', [ContactController::class, 'updateStatus'])->name('update.status');
        Route::delete('/{id}', [ContactController::class, 'deleteInquiry'])->name('delete');
        Route::get('/export', [ContactController::class, 'exportInquiries'])->name('export');
    });
});

// --- ROTTE DI FALLBACK (404) ---
Route::fallback(function () {
    return Inertia::render('Errors/404', ['status' => 404]);
})->where('any', '.*');


// Test specifico per ambiente online
Route::get('/api/test-online', function () {
    try {
        $data = [
            'environment' => app()->environment(),
            'debug' => config('app.debug'),
            'app_url' => config('app.url'),
            'database_connected' => false,
            'email_config' => [
                'driver' => config('mail.default'),
                'host' => config('mail.mailers.smtp.host'),
                'from' => config('mail.from.address'),
                'is_configured' => !empty(config('mail.mailers.smtp.host'))
            ],
            'php_version' => phpversion(),
            'laravel_version' => app()->version(),
            'timestamp' => now()->format('Y-m-d H:i:s')
        ];
        
        // Test database connection
        try {
            \DB::connection()->getPdo();
            $data['database_connected'] = true;
            $data['database_name'] = \DB::connection()->getDatabaseName();
        } catch (\Exception $e) {
            $data['database_error'] = $e->getMessage();
        }
        
        // Test email configuration
        try {
            $data['email_test'] = 'Not attempted';
            // Test semplice senza inviare
            $data['mail_transport'] = config('mail.default');
        } catch (\Exception $e) {
            $data['email_error'] = $e->getMessage();
        }
        
        return response()->json([
            'success' => true,
            'data' => $data,
            'server_info' => [
                'php_sapi' => php_sapi_name(),
                'server_addr' => $_SERVER['SERVER_ADDR'] ?? 'Unknown',
                'document_root' => $_SERVER['DOCUMENT_ROOT'] ?? 'Unknown'
            ]
        ]);
        
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'error' => $e->getMessage(),
            'trace' => config('app.debug') ? $e->getTraceAsString() : null
        ], 500);
    }
});