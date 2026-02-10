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

// --- ADMIN - ROTTE PUBBLICHE ---
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login-admin', [AuthAdminController::class, 'showLoginForm'])->name('login');
    Route::post('/login-admin', [AuthAdminController::class, 'login'])->name('login.submit');
    
    Route::get('/register-admin', [AuthAdminController::class, 'showRegisterForm'])->name('register');
    Route::post('/register-admin', [AuthAdminController::class, 'register'])->name('register.submit');
    
    Route::get('/api/debug', [AdminOnlineStatusController::class, 'debug'])->name('api.debug');
});

// --- ADMIN - ROTTE PROTETTE ---
Route::middleware(['admin', \App\Http\Middleware\TrackAdminActivity::class])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [DashboardAdminController::class, 'index'])->name('dashboard');
    Route::post('/logout', [AuthAdminController::class, 'logout'])->name('logout');
    
    Route::get('/check-events', [DashboardAdminController::class, 'checkEventsStatus'])->name('events.check');
    Route::post('/profile/update', [ProfileController::class, 'update'])->name('profile.update');
    
    Route::prefix('api')->name('api.')->group(function () {
        Route::get('/online-status', [AdminOnlineStatusController::class, 'getOnlineAdmins'])->name('online.status');
        Route::post('/heartbeat', [AdminOnlineStatusController::class, 'heartbeat'])->name('heartbeat');
        Route::get('/simple-status', [AdminOnlineStatusController::class, 'simpleStatus'])->name('simple.status');
    });
    
    Route::prefix('users')->name('users.')->group(function () {
        Route::delete('/{user}', [UserController::class, 'destroy'])->name('destroy');
        Route::put('/{user}/promote', [UserController::class, 'promote'])->name('promote');
        Route::put('/{user}/demote', [UserController::class, 'demote'])->name('demote');
        Route::get('/online-stats', [DashboardAdminController::class, 'getOnlineStats'])->name('online.stats');
    });
    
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
    
    Route::prefix('settings')->name('settings.')->group(function () {
        Route::get('/', [SettingsController::class, 'index'])->name('index');
        Route::post('/', [SettingsController::class, 'store'])->name('store');
    });
    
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

// --- DEBUG ENDPOINTS PER EMAIL ---
Route::prefix('debug')->group(function () {
    // Test email diretto
    Route::get('/email-test', function() {
        try {
            error_log("\n=== DEBUG EMAIL TEST ===");
            
            // Forza configurazione
            config([
                'mail.default' => 'smtp',
                'mail.mailers.smtp.host' => 'smtp.gmail.com',
                'mail.mailers.smtp.port' => 587,
                'mail.mailers.smtp.encryption' => 'tls',
                'mail.mailers.smtp.username' => 'alessandrorigido5@gmail.com',
                'mail.mailers.smtp.password' => 'nhrw xure ssta xxde',
                'mail.mailers.smtp.timeout' => 30,
                'mail.from.address' => 'alessandrorigido5@gmail.com',
                'mail.from.name' => 'Methe Resort',
            ]);
            
            $config = [
                'environment' => app()->environment(),
                'mail_host' => config('mail.mailers.smtp.host'),
                'mail_port' => config('mail.mailers.smtp.port'),
                'mail_username' => config('mail.mailers.smtp.username'),
                'mail_from' => config('mail.from.address'),
                'mail_from_name' => config('mail.from.name'),
                'app_url' => config('app.url'),
            ];
            
            error_log("Configurazione: " . print_r($config, true));
            
            // Test invio email
            Mail::raw('Test email da Methe Resort - ' . date('Y-m-d H:i:s'), function ($message) {
                $message->to('alessandrorigido5@gmail.com')
                        ->subject('Test Email Online - ' . date('Y-m-d H:i'))
                        ->from('alessandrorigido5@gmail.com', 'Methe Resort');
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
            error_log("Trace: " . $e->getTraceAsString());
            
            return response()->json([
                'success' => false,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'config' => $config ?? [],
                'timestamp' => now()->format('Y-m-d H:i:s')
            ], 500);
        }
    });
    
    // Test configurazione sistema
    Route::get('/system-config', function() {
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
                'trace' => $e->getTraceAsString()
            ], 500);
        }
    });
    
    // Test semplice SMTP
    Route::get('/smtp-test', function() {
        try {
            $host = 'smtp.gmail.com';
            $port = 587;
            
            $fp = @fsockopen($host, $port, $errno, $errstr, 10);
            
            if (!$fp) {
                return response()->json([
                    'success' => false,
                    'message' => "SMTP connection failed: $errstr ($errno)",
                    'host' => $host,
                    'port' => $port
                ], 500);
            }
            
            fclose($fp);
            
            return response()->json([
                'success' => true,
                'message' => "SMTP connection successful to $host:$port",
                'host' => $host,
                'port' => $port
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