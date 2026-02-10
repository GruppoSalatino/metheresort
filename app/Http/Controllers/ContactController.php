<?php

namespace App\Http\Controllers;

use App\Models\VillaInquiry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use App\Mail\VillaInquiryNotification;
use App\Mail\VillaInquiryConfirmation;

class ContactController extends Controller
{
    // Invia richiesta per villetta
    public function sendVillaInquiry(Request $request, $villa = null)
    {
        // DEBUG: Log iniziale
        error_log("\n" . str_repeat("=", 80));
        error_log("🚀 INIZIO RICHIESTA VILLETTA - " . now()->format('Y-m-d H:i:s'));
        error_log("Villa param: " . ($villa ?? 'NULL'));
        error_log("Email richiedente: " . $request->input('email', 'NON FORNITA'));
        error_log("IP: " . $request->ip());
        error_log("User Agent: " . substr($request->userAgent() ?? '', 0, 100));
        error_log(str_repeat("=", 80));
        
        Log::channel('single')->info('INIZIO RICHIESTA VILLETTA', [
            'villa_param' => $villa,
            'email' => $request->input('email'),
            'ip' => $request->ip(),
            'url' => $request->fullUrl(),
            'method' => $request->method()
        ]);

        // Se $villa è null, cerca nel body della request
        $villaSlug = $villa ?? $request->input('villa_type');
        error_log("🔍 Villa slug determinata: " . $villaSlug);
        
        // Configurazioni villette
        $villasConfig = [
            'malvasia' => [
                'name' => 'Malvasia',
                'admin_email' => 'alessandrorigido5@gmail.com',
                'reply_to' => 'alessandrorigido5@gmail.com'
            ],
            'negroamaro' => [
                'name' => 'Negroamaro',
                'admin_email' => 'alessandrorigido5@gmail.com',
                'reply_to' => 'alessandrorigido5@gmail.com'
            ],
            'primitivo' => [
                'name' => 'Primitivo',
                'admin_email' => 'alessandrorigido5@gmail.com',
                'reply_to' => 'alessandrorigido5@gmail.com'
            ],
            'minutolo' => [
                'name' => 'Minutolo',
                'admin_email' => 'alessandrorigido5@gmail.com',
                'reply_to' => 'alessandrorigido5@gmail.com'
            ],
            'verdeca' => [
                'name' => 'Verdeca',
                'admin_email' => 'alessandrorigido5@gmail.com',
                'reply_to' => 'alessandrorigido5@gmail.com'
            ],
        ];
        
        error_log("🔍 Controllo configurazione villetta: " . $villaSlug);
        if (!isset($villasConfig[$villaSlug])) {
            error_log("❌ ERRORE: Villetta non valida: " . $villaSlug);
            error_log("Villette disponibili: " . implode(', ', array_keys($villasConfig)));
            
            return response()->json([
                'success' => false,
                'message' => 'Villetta non valida. Le villette disponibili sono: ' . 
                            implode(', ', array_column($villasConfig, 'name'))
            ], 400);
        }
        
        $villaConfig = $villasConfig[$villaSlug];
        error_log("✅ Villetta configurata: " . $villaConfig['name']);
        
        // Validazione
        $validator = Validator::make($request->all(), [
            'nome' => 'required|string|max:100',
            'cognome' => 'required|string|max:100',
            'email' => 'required|email|max:150',
            'telefono' => 'nullable|string|max:20',
            'data_inizio' => 'nullable|date|after_or_equal:today',
            'data_fine' => 'nullable|date|after:data_inizio',
            'messaggio' => 'required|string|min:10|max:2000',
            'privacy' => 'required|accepted',
            'villa_type' => 'required|string'
        ], [
            'nome.required' => 'Il nome è obbligatorio',
            'cognome.required' => 'Il cognome è obbligatorio',
            'email.required' => 'L\'email è obbligatoria',
            'email.email' => 'Inserisci un\'email valida',
            'messaggio.required' => 'Il messaggio è obbligatorio',
            'privacy.accepted' => 'Devi accettare la privacy policy',
            'data_inizio.after_or_equal' => 'La data di check-in non può essere nel passato',
            'data_fine.after' => 'La data di check-out deve essere successiva al check-in'
        ]);
        
        if ($validator->fails()) {
            $firstError = $validator->errors()->first();
            error_log("❌ ERRORE VALIDAZIONE: " . $firstError);
            
            return response()->json([
                'success' => false,
                'message' => $firstError
            ], 422);
        }
        
        error_log("✅ Validazione superata");
        
        // DEBUG: Mostra tutti i dati ricevuti
        error_log("📋 DATI RICEVUTI:");
        error_log("  Nome: " . $request->nome);
        error_log("  Cognome: " . $request->cognome);
        error_log("  Email: " . $request->email);
        error_log("  Telefono: " . ($request->telefono ?? 'NON FORNITO'));
        error_log("  Check-in: " . ($request->data_inizio ?? 'NON FORNITO'));
        error_log("  Check-out: " . ($request->data_fine ?? 'NON FORNITO'));
        error_log("  Messaggio: " . substr($request->messaggio, 0, 100) . "...");
        error_log("  Privacy accettata: " . ($request->privacy ? 'SI' : 'NO'));
        error_log("  Villa type: " . $request->villa_type);
        
        try {
            error_log("\n💾 TENTATIVO SALVATAGGIO NEL DATABASE...");
            
            // Salva nel database
            $inquiryData = [
                'villa_name' => $villaConfig['name'],
                'villa_slug' => $villaSlug,
                'name' => $request->nome,
                'surname' => $request->cognome,
                'email' => $request->email,
                'phone' => $request->telefono,
                'checkin_date' => $request->data_inizio,
                'checkout_date' => $request->data_fine,
                'message' => $request->messaggio,
                'privacy_accepted' => (bool) $request->privacy,
                'language' => $request->input('lingua', 'it'),
                'status' => 'new',
                'source_ip' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'metadata' => [
                    'form_subject' => $request->input('subject', 'Richiesta informazioni'),
                    'referrer' => $request->headers->get('referer'),
                    'browser' => $this->getBrowserInfo($request->userAgent()),
                    'raw_data_received' => $request->except(['messaggio', 'privacy']) // Escludi campi sensibili
                ]
            ];
            
            error_log("📝 Dati per il salvataggio DB:");
            foreach ($inquiryData as $key => $value) {
                if ($key !== 'message' && $key !== 'metadata') {
                    error_log("  {$key}: " . (is_bool($value) ? ($value ? 'true' : 'false') : $value));
                }
            }
            
            $inquiry = VillaInquiry::create($inquiryData);
            
            error_log("✅ SUCCESSO: Inquiry salvato nel DB con ID: " . $inquiry->id);
            Log::info('Inquiry salvato nel DB', [
                'id' => $inquiry->id,
                'villa' => $villaSlug,
                'email' => $request->email
            ]);
            
            // DEBUG dettagliato per email
            error_log("\n📧 CONFIGURAZIONE EMAIL VERIFICA:");
            error_log("  MAIL_MAILER: " . config('mail.default'));
            error_log("  MAIL_HOST: " . config('mail.mailers.smtp.host'));
            error_log("  MAIL_PORT: " . config('mail.mailers.smtp.port'));
            error_log("  MAIL_USERNAME: " . (config('mail.mailers.smtp.username') ? 'SET' : 'NOT SET'));
            error_log("  MAIL_FROM_ADDRESS: " . config('mail.from.address'));
            error_log("  MAIL_FROM_NAME: " . config('mail.from.name'));
            error_log("  APP_URL: " . config('app.url'));
            error_log("  APP_DEBUG: " . (config('app.debug') ? 'true' : 'false'));
            
            // Per ambiente online, aggiungi logging extra
            if (!app()->environment('local')) {
                Log::info('Configurazione email ambiente online', [
                    'mail_host' => config('mail.mailers.smtp.host'),
                    'mail_port' => config('mail.mailers.smtp.port'),
                    'mail_username_set' => !empty(config('mail.mailers.smtp.username')),
                    'mail_from' => config('mail.from.address'),
                    'app_env' => app()->environment()
                ]);
            }
            
            // Variabili per tracciare stato invio email
            $emailStatus = [
                'confirmation_sent' => false,
                'confirmation_error' => null,
                'notification_sent' => false,
                'notification_error' => null
            ];
            
            // FORZA CONFIGURAZIONE EMAIL PER AMBIENTE ONLINE
            $this->ensureMailConfiguration();
            
            // 1. Invia email di conferma all'utente
            error_log("\n📤 TENTATIVO INVIO EMAIL CONFERMA ALL'UTENTE...");
            error_log("  Destinatario: " . $request->email);
            
            try {
                error_log("  Creazione oggetto mail...");
                $confirmationMail = new VillaInquiryConfirmation($inquiry, $villaConfig);
                error_log("  Oggetto mail creato");
                
                $result = $this->sendEmailSafely($request->email, $confirmationMail, 'conferma');
                
                if ($result['success']) {
                    $emailStatus['confirmation_sent'] = true;
                    error_log("✅ SUCCESSO: Email conferma inviata a: " . $request->email);
                    
                    Log::info('Email conferma inviata', [
                        'to' => $request->email,
                        'inquiry_id' => $inquiry->id
                    ]);
                } else {
                    $emailStatus['confirmation_error'] = $result['error'];
                    error_log("❌ ERRORE INVIO EMAIL CONFERMA: " . $result['error']);
                }
                
            } catch (\Exception $e) {
                $emailStatus['confirmation_error'] = $e->getMessage();
                error_log("❌ ERRORE CREAZIONE MAIL CONFERMA: " . $e->getMessage());
                Log::error('Errore creazione mail conferma', [
                    'error' => $e->getMessage(),
                    'to' => $request->email,
                    'inquiry_id' => $inquiry->id
                ]);
            }
            
            // 2. Invia email di notifica all'amministratore
            error_log("\n📤 TENTATIVO INVIO EMAIL NOTIFICA ALL'ADMIN...");
            error_log("  Destinatario: " . $villaConfig['admin_email']);
            
            try {
                error_log("  Creazione oggetto mail notifica...");
                $notificationMail = new VillaInquiryNotification($inquiry, $villaConfig);
                error_log("  Oggetto mail notifica creato");
                
                $result = $this->sendEmailSafely($villaConfig['admin_email'], $notificationMail, 'notifica');
                
                if ($result['success']) {
                    $emailStatus['notification_sent'] = true;
                    error_log("✅ SUCCESSO: Email notifica inviata a admin");
                    
                    Log::info('Email notifica inviata', [
                        'to' => $villaConfig['admin_email'],
                        'inquiry_id' => $inquiry->id
                    ]);
                } else {
                    $emailStatus['notification_error'] = $result['error'];
                    error_log("❌ ERRORE INVIO EMAIL NOTIFICA: " . $result['error']);
                }
                
            } catch (\Exception $e) {
                $emailStatus['notification_error'] = $e->getMessage();
                error_log("❌ ERRORE CREAZIONE MAIL NOTIFICA: " . $e->getMessage());
                Log::error('Errore creazione mail notifica', [
                    'error' => $e->getMessage(),
                    'to' => $villaConfig['admin_email'],
                    'inquiry_id' => $inquiry->id
                ]);
            }
            
            // Riassunto operazione
            error_log("\n" . str_repeat("=", 80));
            error_log("📊 RIEPILOGO OPERAZIONE:");
            error_log("  ID Richiesta: #" . $inquiry->id);
            error_log("  Villetta: " . $villaConfig['name']);
            error_log("  Email conferma utente: " . ($emailStatus['confirmation_sent'] ? '✅ INVIATA' : '❌ FALLITA'));
            error_log("  Email notifica admin: " . ($emailStatus['notification_sent'] ? '✅ INVIATA' : '❌ FALLITA'));
            
            if ($emailStatus['confirmation_error']) {
                error_log("  Errore conferma: " . $emailStatus['confirmation_error']);
            }
            if ($emailStatus['notification_error']) {
                error_log("  Errore notifica: " . $emailStatus['notification_error']);
            }
            
            error_log(str_repeat("=", 80) . "\n");
            
            // Determina messaggio di risposta in base al successo delle email
            if ($emailStatus['confirmation_sent'] && $emailStatus['notification_sent']) {
                $message = 'Richiesta inviata con successo! Ti abbiamo inviato una email di conferma.';
                $statusCode = 200;
            } elseif ($emailStatus['confirmation_sent'] && !$emailStatus['notification_sent']) {
                $message = 'Richiesta ricevuta! Ti abbiamo inviato una email di conferma. (Notifica admin non inviata)';
                $statusCode = 200;
            } elseif (!$emailStatus['confirmation_sent'] && $emailStatus['notification_sent']) {
                $message = 'Richiesta ricevuta! (Email conferma non inviata)';
                $statusCode = 200;
            } else {
                $message = 'Richiesta salvata ma si sono verificati problemi con le email. Ti contatteremo presto.';
                $statusCode = 200; // Comunque restituiamo successo perché il dato è salvato
            }
            
            return response()->json([
                'success' => true,
                'message' => $message,
                'inquiry_id' => $inquiry->id,
                'email_status' => [
                    'confirmation_sent' => $emailStatus['confirmation_sent'],
                    'notification_sent' => $emailStatus['notification_sent'],
                    'errors' => [
                        'confirmation' => $emailStatus['confirmation_error'],
                        'notification' => $emailStatus['notification_error']
                    ]
                ],
                'debug' => config('app.debug') ? [
                    'villa_slug' => $villaSlug,
                    'villa_name' => $villaConfig['name'],
                    'created_at' => $inquiry->created_at,
                    'config_check' => [
                        'mail_host' => config('mail.mailers.smtp.host'),
                        'mail_from' => config('mail.from.address')
                    ]
                ] : null
            ], $statusCode);
            
        } catch (\Exception $e) {
            error_log("\n" . str_repeat("!", 80));
            error_log("💥 ERRORE CRITICO DURANTE L'ELABORAZIONE:");
            error_log("  Messaggio: " . $e->getMessage());
            error_log("  File: " . $e->getFile());
            error_log("  Linea: " . $e->getLine());
            error_log("  Trace:");
            $traceLines = explode("\n", $e->getTraceAsString());
            foreach (array_slice($traceLines, 0, 10) as $traceLine) { // Mostra solo prime 10 linee
                error_log("    " . $traceLine);
            }
            error_log(str_repeat("!", 80));
            
            Log::error('Errore generale sendVillaInquiry', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'villa_slug' => $villaSlug,
                'email' => $request->input('email')
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Si è verificato un errore interno durante l\'elaborazione della richiesta.',
                'debug_error' => config('app.debug') ? $e->getMessage() : null,
                'support_id' => 'ERR-' . time()
            ], 500);
        }
    }
    
    // API per ottenere richieste (admin)
    public function getInquiries(Request $request)
    {
        $inquiries = VillaInquiry::withTrashed()
            ->latest()
            ->when($request->filled('search'), function ($query) use ($request) {
                return $query->search($request->search);
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                return $query->where('status', $request->status);
            })
            ->when($request->filled('villa'), function ($query) use ($request) {
                return $query->where('villa_slug', $request->villa);
            })
            ->when($request->filled('date_from'), function ($query) use ($request) {
                return $query->whereDate('created_at', '>=', $request->date_from);
            })
            ->when($request->filled('date_to'), function ($query) use ($request) {
                return $query->whereDate('created_at', '<=', $request->date_to);
            })
            ->paginate($request->get('per_page', 15));
        
        return response()->json([
            'success' => true,
            'data' => $inquiries,
            'stats' => [
                'total' => VillaInquiry::count(),
                'new' => VillaInquiry::new()->count(),
                'read' => VillaInquiry::read()->count(),
                'replied' => VillaInquiry::replied()->count(),
                'by_villa' => VillaInquiry::selectRaw('villa_slug, villa_name, COUNT(*) as count')
                    ->groupBy('villa_slug', 'villa_name')
                    ->get()
            ]
        ]);
    }
    
    // Mostra singola richiesta
    public function showInquiry($id)
    {
        $inquiry = VillaInquiry::withTrashed()->findOrFail($id);
        
        // Se non è stata ancora letta, marca come letta
        if ($inquiry->status === 'new') {
            $inquiry->update(['status' => 'read']);
        }
        
        return response()->json([
            'success' => true,
            'data' => $inquiry
        ]);
    }
    
    // Aggiorna status richiesta
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:new,read,replied,archived'
        ]);
        
        $inquiry = VillaInquiry::findOrFail($id);
        $inquiry->update(['status' => $request->status]);
        
        return response()->json([
            'success' => true,
            'message' => 'Status aggiornato',
            'data' => $inquiry
        ]);
    }
    
    // Elimina richiesta
    public function deleteInquiry($id)
    {
        $inquiry = VillaInquiry::findOrFail($id);
        $inquiry->delete();
        
        return response()->json([
            'success' => true,
            'message' => 'Richiesta eliminata'
        ]);
    }
    
    // Esporta richieste
    public function exportInquiries(Request $request)
    {
        $inquiries = VillaInquiry::when($request->filled('status'), function ($query) use ($request) {
                return $query->where('status', $request->status);
            })
            ->when($request->filled('villa'), function ($query) use ($request) {
                return $query->where('villa_slug', $request->villa);
            })
            ->when($request->filled('date_from'), function ($query) use ($request) {
                return $query->whereDate('created_at', '>=', $request->date_from);
            })
            ->when($request->filled('date_to'), function ($query) use ($request) {
                return $query->whereDate('created_at', '<=', $request->date_to);
            })
            ->get();
        
        $filename = 'richieste-villette-' . now()->format('Y-m-d') . '.csv';
        
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
        ];
        
        $callback = function () use ($inquiries) {
            $file = fopen('php://output', 'w');
            
            // Intestazione CSV
            fputcsv($file, [
                'ID',
                'Data',
                'Villetta',
                'Nome',
                'Cognome',
                'Email',
                'Telefono',
                'Check-in',
                'Check-out',
                'Giorni',
                'Messaggio',
                'Status',
                'Lingua',
                'IP'
            ]);
            
            foreach ($inquiries as $inquiry) {
                fputcsv($file, [
                    $inquiry->id,
                    $inquiry->created_at->format('d/m/Y H:i'),
                    $inquiry->villa_name,
                    $inquiry->name,
                    $inquiry->surname,
                    $inquiry->email,
                    $inquiry->phone ?? '',
                    $inquiry->checkin_date ? $inquiry->checkin_date->format('d/m/Y') : '',
                    $inquiry->checkout_date ? $inquiry->checkout_date->format('d/m/Y') : '',
                    $inquiry->stay_days ?? '',
                    substr(strip_tags($inquiry->message), 0, 200),
                    $inquiry->status,
                    strtoupper($inquiry->language),
                    $inquiry->source_ip
                ]);
            }
            
            fclose($file);
        };
        
        return response()->stream($callback, 200, $headers);
    }
    
    // Helper per info browser
    private function getBrowserInfo($userAgent)
    {
        $browser = 'Unknown';
        $platform = 'Unknown';
        $device = 'Desktop';
        
        if (!$userAgent) {
            return ['browser' => $browser, 'platform' => $platform, 'device' => $device];
        }
        
        // Piattaforma
        if (preg_match('/linux/i', $userAgent)) {
            $platform = 'Linux';
        } elseif (preg_match('/macintosh|mac os x/i', $userAgent)) {
            $platform = 'Mac';
        } elseif (preg_match('/windows|win32/i', $userAgent)) {
            $platform = 'Windows';
        } elseif (preg_match('/android/i', $userAgent)) {
            $platform = 'Android';
            $device = 'Mobile';
        } elseif (preg_match('/iphone|ipad|ipod/i', $userAgent)) {
            $platform = 'iOS';
            $device = 'Mobile';
        }
        
        // Browser
        if (preg_match('/MSIE/i', $userAgent) && !preg_match('/Opera/i', $userAgent)) {
            $browser = 'Internet Explorer';
        } elseif (preg_match('/Firefox/i', $userAgent)) {
            $browser = 'Mozilla Firefox';
        } elseif (preg_match('/Chrome/i', $userAgent) && !preg_match('/Edg/i', $userAgent)) {
            $browser = 'Google Chrome';
        } elseif (preg_match('/Safari/i', $userAgent) && !preg_match('/Chrome/i', $userAgent)) {
            $browser = 'Apple Safari';
        } elseif (preg_match('/Opera|OPR/i', $userAgent)) {
            $browser = 'Opera';
        } elseif (preg_match('/Edg/i', $userAgent)) {
            $browser = 'Microsoft Edge';
        }
        
        // Rileva se è mobile
        if (preg_match('/(android|iphone|ipad|mobile)/i', $userAgent)) {
            $device = 'Mobile';
        }
        
        return [
            'browser' => $browser,
            'platform' => $platform,
            'device' => $device,
            'user_agent_short' => substr($userAgent, 0, 200)
        ];
    }
    
    // Helper per inviare email in modo sicuro
    private function sendEmailSafely($to, $mailable, $type)
    {
        try {
            // Verifica configurazione base
            if (empty(config('mail.mailers.smtp.host')) || 
                empty(config('mail.from.address'))) {
                throw new \Exception('Configurazione email incompleta: host=' . 
                    config('mail.mailers.smtp.host') . ', from=' . config('mail.from.address'));
            }
            
            // Imposta timeout ridotto per non bloccare
            $originalTimeout = ini_get('default_socket_timeout');
            ini_set('default_socket_timeout', 10);
            
            Mail::to($to)->send($mailable);
            
            ini_set('default_socket_timeout', $originalTimeout);
            
            return ['success' => true, 'error' => null];
            
        } catch (\Exception $e) {
            ini_set('default_socket_timeout', $originalTimeout ?? 60);
            
            // Verifica se è un errore di trasporto SMTP
            if (strpos($e->getMessage(), 'Connection could not be established') !== false ||
                strpos($e->getMessage(), 'Failed to authenticate') !== false ||
                strpos($e->getMessage(), 'Swift_TransportException') !== false) {
                
                // Prova con configurazione alternativa per Google
                return $this->sendEmailWithAlternativeConfig($to, $mailable, $type, $e);
            }
            
            // Log dettagliato dell'errore
            Log::error("Errore invio email {$type}", [
                'error' => $e->getMessage(),
                'to' => $to,
                'mail_config' => [
                    'host' => config('mail.mailers.smtp.host'),
                    'port' => config('mail.mailers.smtp.port'),
                    'from' => config('mail.from.address')
                ]
            ]);
            
            return ['success' => false, 'error' => $e->getMessage()];
        }
    }
    
    // Configurazione alternativa per Google SMTP
    private function sendEmailWithAlternativeConfig($to, $mailable, $type, $originalException)
    {
        try {
            // Forza configurazione Google SMTP
            config([
                'mail.mailers.smtp.host' => 'smtp.gmail.com',
                'mail.mailers.smtp.port' => 587,
                'mail.mailers.smtp.encryption' => 'tls',
                'mail.mailers.smtp.username' => 'alessandrorigido5@gmail.com',
                'mail.mailers.smtp.password' => env('MAIL_PASSWORD', ''),
                'mail.from.address' => 'alessandrorigido5@gmail.com',
                'mail.from.name' => 'Methe Resort'
            ]);
            
            // Ricrea il transport con la nuova configurazione
            try {
                // Prova a reinizializzare il mailer se possibile
                if (method_exists(app('mailer'), 'getSwiftMailer')) {
                    app('mailer')->getSwiftMailer()->getTransport()->stop();
                    app('mailer')->getSwiftMailer()->setTransport(null);
                }
            } catch (\Exception $e) {
                // Ignora errori di reinizializzazione
                Log::warning('Errore reinizializzazione mailer', ['error' => $e->getMessage()]);
            }
            
            // Imposta timeout
            $originalTimeout = ini_get('default_socket_timeout');
            ini_set('default_socket_timeout', 10);
            
            Mail::to($to)->send($mailable);
            
            ini_set('default_socket_timeout', $originalTimeout);
            
            Log::info("Email {$type} inviata con configurazione alternativa", ['to' => $to]);
            
            return ['success' => true, 'error' => null];
            
        } catch (\Exception $e) {
            ini_set('default_socket_timeout', $originalTimeout ?? 60);
            
            Log::error("Errore anche con configurazione alternativa per email {$type}", [
                'original_error' => $originalException->getMessage(),
                'alternative_error' => $e->getMessage(),
                'to' => $to
            ]);
            
            return ['success' => false, 'error' => $e->getMessage()];
        }
    }
    
    // Assicura che la configurazione email sia corretta
    // private function ensureMailConfiguration()
    // {
    //     // Se siamo online e la configurazione è log, forziamo SMTP
    //     if (!app()->environment('local') && config('mail.default') === 'log') {
    //         config([
    //             'mail.default' => 'smtp',
    //             'mail.mailers.smtp' => [
    //                 'transport' => 'smtp',
    //                 'host' => env('MAIL_HOST', 'smtp.gmail.com'),
    //                 'port' => env('MAIL_PORT', 587),
    //                 'encryption' => env('MAIL_ENCRYPTION', 'tls'),
    //                 'username' => env('MAIL_USERNAME', 'alessandrorigido5@gmail.com'),
    //                 'password' => env('MAIL_PASSWORD', ''),
    //                 'timeout' => null,
    //             ],
    //             'mail.from' => [
    //                 'address' => env('MAIL_FROM_ADDRESS', 'alessandrorigido5@gmail.com'),
    //                 'name' => env('MAIL_FROM_NAME', 'Methe Resort'),
    //             ]
    //         ]);
            
    //         Log::info('Configurazione email forzata a SMTP per ambiente online');
    //     }
    // }

    private function ensureMailConfiguration()
    {
        // Se siamo online e la configurazione è log o mailtrap, forziamo SMTP
        if (!app()->environment('local')) {
            $currentDriver = config('mail.default');
            
            // Forza configurazione SMTP solo se non già configurato
            if (in_array($currentDriver, ['log', 'mailtrap', 'array'])) {
                config([
                    'mail.default' => 'smtp',
                    'mail.mailers.smtp' => [
                        'transport' => 'smtp',
                        'host' => env('MAIL_HOST', 'smtp.gmail.com'),
                        'port' => env('MAIL_PORT', 587),
                        'encryption' => env('MAIL_ENCRYPTION', 'tls'),
                        'username' => env('MAIL_USERNAME', 'alessandrorigido5@gmail.com'),
                        'password' => env('MAIL_PASSWORD', ''),
                        'timeout' => 30, // Aumenta timeout
                        'auth_mode' => null,
                    ],
                    'mail.from' => [
                        'address' => env('MAIL_FROM_ADDRESS', 'alessandrorigido5@gmail.com'),
                        'name' => env('MAIL_FROM_NAME', 'Methe Resort'),
                    ]
                ]);
                
                Log::info('Configurazione email forzata a SMTP per ambiente online', [
                    'previous_driver' => $currentDriver,
                    'new_host' => config('mail.mailers.smtp.host'),
                    'env' => app()->environment()
                ]);
            }
            
            // DEBUG: Log configurazione finale
            Log::debug('Configurazione email finale', [
                'driver' => config('mail.default'),
                'host' => config('mail.mailers.smtp.host'),
                'port' => config('mail.mailers.smtp.port'),
                'username_set' => !empty(config('mail.mailers.smtp.username')),
                'from' => config('mail.from.address')
            ]);
        }
    }
    
    // API per ottenere la lista delle villette disponibili
    public function getAvailableVillas()
    {
        $villas = [
            'malvasia' => [
                'name' => 'Malvasia',
                'slug' => 'malvasia',
                'description' => 'Villetta di lusso con vista panoramica'
            ],
            'negroamaro' => [
                'name' => 'Negroamaro',
                'slug' => 'negroamaro',
                'description' => 'Villetta con piscina privata'
            ],
            'primitivo' => [
                'name' => 'Primitivo',
                'slug' => 'primitivo',
                'description' => 'Villetta familiare con giardino'
            ],
            'minutolo' => [
                'name' => 'Minutolo',
                'slug' => 'minutolo',
                'description' => 'Villetta romantica per coppie'
            ],
            'verdeca' => [
                'name' => 'Verdeca',
                'slug' => 'verdeca',
                'description' => 'Villetta con spa privata'
            ],
        ];
        
        return response()->json([
            'success' => true,
            'data' => $villas
        ]);
    }
}