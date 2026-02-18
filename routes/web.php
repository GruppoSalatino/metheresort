<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Admin\AuthAdminController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\Admin\DashboardAdminController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\AdminOnlineStatusController;
use App\Http\Controllers\Admin\TestimonialController;
use App\Http\Controllers\VillaContactController;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;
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

// --- API PUBBLICHE ---
// API Testimonianze Pubbliche
Route::get('/api/testimonials', [TestimonialController::class, 'publicIndex'])->name('api.testimonials.public');

// --- API CONTATTI VILLETTE ---
Route::prefix('api/contact')->name('api.contact.')->group(function () {
    // Route specifiche per ogni villetta
    Route::post('/negroamaro', [VillaContactController::class, 'sendVillaInquiry'])->name('negroamaro');
    Route::post('/malvasia', [VillaContactController::class, 'sendVillaInquiry'])->name('malvasia');
    Route::post('/primitivo', [VillaContactController::class, 'sendVillaInquiry'])->name('primitivo');
    Route::post('/minutolo', [VillaContactController::class, 'sendVillaInquiry'])->name('minutolo');
    Route::post('/verdeca', [VillaContactController::class, 'sendVillaInquiry'])->name('verdeca');
    
    // Route dinamica per tutte le villette
    Route::post('/villa/{villa}', [VillaContactController::class, 'sendVillaInquiry'])->name('villa');
    
    // API per ottenere la lista delle villette disponibili
    Route::get('/villas', [VillaContactController::class, 'getAvailableVillas'])->name('villas');
});

// --- API CONTATTI GENERALI ---
Route::prefix('api/general-contact')->name('api.general-contact.')->group(function () {
    // Invia richiesta contatto generale
    Route::post('/', [ContactController::class, 'sendContact'])->name('send');
    
    // API per ottenere dipartimenti disponibili
    Route::get('/departments', [ContactController::class, 'getDepartments'])->name('departments');
});

// --- UTENTI NORMALI ---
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
    // Dashboard
    Route::get('/dashboard', [DashboardAdminController::class, 'index'])->name('dashboard');
    Route::post('/logout', [AuthAdminController::class, 'logout'])->name('logout');
    Route::get('/check-events', [DashboardAdminController::class, 'checkEventsStatus'])->name('events.check');
    
    // Profilo
    Route::post('/profile/update', [ProfileController::class, 'update'])->name('profile.update');
    
    // API Admin
    Route::prefix('api')->name('api.')->group(function () {
        Route::get('/online-status', [AdminOnlineStatusController::class, 'getOnlineAdmins'])->name('online.status');
        Route::post('/heartbeat', [AdminOnlineStatusController::class, 'heartbeat'])->name('heartbeat');
        Route::get('/simple-status', [AdminOnlineStatusController::class, 'simpleStatus'])->name('simple.status');
    });
    
    // Gestione Utenti
    Route::prefix('users')->name('users.')->group(function () {
        Route::delete('/{user}', [UserController::class, 'destroy'])->name('destroy');
        Route::put('/{user}/promote', [UserController::class, 'promote'])->name('promote');
        Route::put('/{user}/demote', [UserController::class, 'demote'])->name('demote');
        Route::get('/online-stats', [DashboardAdminController::class, 'getOnlineStats'])->name('online.stats');
    });
    
    // Gestione Eventi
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
    
    // --- GESTIONE TESTIMONIANZE (con cestino) ---
    Route::prefix('testimonials')->name('testimonials.')->group(function () {
        // API Routes (ORDINE IMPORTANTE: prima le route specifiche, poi quelle con parametri)
        Route::get('/api', [TestimonialController::class, 'api'])->name('api.index');
        Route::get('/stats', [TestimonialController::class, 'stats'])->name('stats');
        Route::get('/trash', [TestimonialController::class, 'trash'])->name('trash');
        Route::post('/empty-trash', [TestimonialController::class, 'emptyTrash'])->name('empty-trash');
        
        // Route con parametri (devono andare DOPO le route specifiche)
        Route::post('/', [TestimonialController::class, 'store'])->name('store');
        Route::put('/{id}', [TestimonialController::class, 'update'])->name('update');
        Route::delete('/{id}', [TestimonialController::class, 'destroy'])->name('destroy');
        Route::post('/{id}/restore', [TestimonialController::class, 'restore'])->name('restore');
        Route::delete('/{id}/force', [TestimonialController::class, 'forceDelete'])->name('force-delete');
        Route::post('/{id}/toggle-status', [TestimonialController::class, 'toggleStatus'])->name('toggle');
    });
    
    // Impostazioni
    Route::prefix('settings')->name('settings.')->group(function () {
        Route::get('/', [SettingsController::class, 'index'])->name('index');
        Route::post('/', [SettingsController::class, 'store'])->name('store');
    });
    
    // --- GESTIONE RICHIESTE VILLETTE (ADMIN) ---
    Route::prefix('villa-inquiries')->name('villa-inquiries.')->group(function () {
        Route::get('/', function () {
            return Inertia::render('Admin/Contacts/VillaInquiries');
        })->name('index');
        
        // API Routes (ORDINE IMPORTANTE: prima le route specifiche, poi quelle con parametri)
        Route::get('/stats', [VillaContactController::class, 'getStats'])->name('stats'); 
        Route::get('/api', [VillaContactController::class, 'getInquiries'])->name('api.index');
        Route::get('/trash', [VillaContactController::class, 'getTrash'])->name('trash');
        Route::post('/empty-trash', [VillaContactController::class, 'emptyTrash'])->name('empty-trash');
        Route::get('/export', [VillaContactController::class, 'exportInquiries'])->name('export');
        
        // Route con parametri (devono andare DOPO le route specifiche)
        Route::get('/{id}', [VillaContactController::class, 'showInquiry'])->name('show');
        Route::put('/{id}/status', [VillaContactController::class, 'updateStatus'])->name('update.status');
        Route::delete('/{id}', [VillaContactController::class, 'destroy'])->name('destroy');
        Route::post('/{id}/restore', [VillaContactController::class, 'restore'])->name('restore');
        Route::delete('/{id}/force', [VillaContactController::class, 'forceDelete'])->name('force-delete');
    });
    
    // --- GESTIONE RICHIESTE CONTATTI GENERALI (ADMIN) ---
    Route::prefix('contact-inquiries')->name('contact-inquiries.')->group(function () {
        Route::get('/', function () {
            return Inertia::render('Admin/Contacts/ContactInquiries');
        })->name('index');
        
        // API Routes (ORDINE IMPORTANTE: prima le route specifiche, poi quelle con parametri)
        Route::get('/stats', [ContactController::class, 'getStats'])->name('stats');
        Route::get('/api', [ContactController::class, 'getInquiries'])->name('api.index');
        Route::get('/trash', [ContactController::class, 'getTrash'])->name('trash');
        Route::post('/empty-trash', [ContactController::class, 'emptyTrash'])->name('empty-trash');
        Route::get('/export', [ContactController::class, 'exportInquiries'])->name('export');
        
        // Route con parametri (devono andare DOPO le route specifiche)
        Route::get('/{id}', [ContactController::class, 'showInquiry'])->name('show');
        Route::put('/{id}/status', [ContactController::class, 'updateStatus'])->name('update.status');
        Route::delete('/{id}', [ContactController::class, 'deleteInquiry'])->name('delete');
        Route::post('/{id}/restore', [ContactController::class, 'restoreInquiry'])->name('restore');
        Route::delete('/{id}/force', [ContactController::class, 'forceDeleteInquiry'])->name('force-delete');
    });
});

// --- ROTTE DI FALLBACK (404) ---
Route::fallback(function () {
    return Inertia::render('Errors/404', ['status' => 404]);
})->where('any', '.*');