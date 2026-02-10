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
use Illuminate\Support\Facades\Mail;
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

// --- ENDPOINT DI TEST PER EMAIL ONLINE ---
Route::prefix('test')->group(function () {
    // Test email semplice
    Route::get('/email-direct', function () {
        try {
            error_log("\n=== TEST EMAIL DIRETTO ===");
            
            // Configurazione
            $config = [
                'environment' => app()->environment(),
                'mail_host' => config('mail.mailers.smtp.host'),
                'mail_port' => config('mail.mailers.smtp.port'),
                'mail_username' => config('mail.mailers.smtp.username'),
                'mail_from' => config('mail.from.address'),
                'mail_from_name' => config('mail.from.name'),
                'app_url' => config('app.url'),
                'app_debug' => config('app.debug')
            ];
            
            error_log("Configurazione: " . print_r($config, true));
            
            // Test semplice
            Mail::raw('Test email da Methe Resort - ' . date('Y-m-d H:i:s'), function ($message) use ($config) {
                $message->to('alessandrorigido5@gmail.com')
                        ->subject('Test Email System - ' . config('app.url') . ' - ' . date('Y-m-d H:i'))
                        ->from($config['mail_from'], $config['mail_from_name']);
            });
            
            error_log("✅ Email test inviata!");
            
            return response()->json([
                'success' => true,
                'message' => 'Email test inviata con successo!',
                'config' => $config,
                'timestamp' => now()->format('Y-m-d H:i:s')
            ]);
            
        } catch (\Exception $e) {
            error_log("❌ Errore test email: " . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'error' => $e->getMessage(),
                'trace' => config('app.debug') ? $e->getTraceAsString() : null,
                'config' => $config ?? [],
                'timestamp' => now()->format('Y-m-d H:i:s')
            ], 500);
        }
    });
    
    // Test configurazione sistema
    Route::get('/system-config', function () {
        try {
            $data = [
                'environment' => app()->environment(),
                'debug' => config('app.debug'),
                'app_url' => config('app.url'),
                'database_connected' => false,
                'email_config' => [
                    'driver' => config('mail.default'),
                    'host' => config('mail.mailers.smtp.host'),
                    'port' => config('mail.mailers.smtp.port'),
                    'username' => config('mail.mailers.smtp.username'),
                    'from' => config('mail.from.address'),
                    'from_name' => config('mail.from.name'),
                    'is_configured' => !empty(config('mail.mailers.smtp.host'))
                ],
                'php_version' => phpversion(),
                'laravel_version' => app()->version(),
                'timestamp' => now()->format('Y-m-d H:i:s')
            ];
            
            // Test database connection
            try {
                DB::connection()->getPdo();
                $data['database_connected'] = true;
                $data['database_name'] = DB::connection()->getDatabaseName();
            } catch (\Exception $e) {
                $data['database_error'] = $e->getMessage();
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
    
    // Test creazione inquiry senza email
    Route::get('/test-inquiry', function () {
        try {
            $inquiry = \App\Models\VillaInquiry::create([
                'villa_name' => 'Malvasia',
                'villa_slug' => 'malvasia',
                'name' => 'Test',
                'surname' => 'User',
                'email' => 'test@example.com',
                'phone' => '1234567890',
                'message' => 'Test message without email sending',
                'privacy_accepted' => true,
                'language' => 'it',
                'status' => 'new',
                'source_ip' => '127.0.0.1',
                'user_agent' => 'Test'
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Inquiry creato senza invio email',
                'inquiry_id' => $inquiry->id
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    });
});

// --- ROTTE DI FALLBACK (404) ---
Route::fallback(function () {
    return Inertia::render('Errors/404', ['status' => 404]);
})->where('any', '.*');

Route::get('/debug/email-config', function() {
    return [
        'env' => app()->environment(),
        'mail_default' => config('mail.default'),
        'smtp_host' => config('mail.mailers.smtp.host'),
        'smtp_port' => config('mail.mailers.smtp.port'),
        'smtp_encryption' => config('mail.mailers.smtp.encryption'),
        'smtp_username' => config('mail.mailers.smtp.username') ? '***' : 'not set',
        'from_address' => config('mail.from.address'),
        'from_name' => config('mail.from.name'),
        'variables_env' => [
            'MAIL_HOST' => env('MAIL_HOST'),
            'MAIL_PORT' => env('MAIL_PORT'),
            'MAIL_USERNAME' => env('MAIL_USERNAME') ? '***' : 'not set',
            'MAIL_FROM_ADDRESS' => env('MAIL_FROM_ADDRESS'),
        ]
    ];
});
