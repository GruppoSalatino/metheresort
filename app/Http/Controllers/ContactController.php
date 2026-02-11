<?php

namespace App\Http\Controllers;

use App\Models\VillaInquiry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use App\Mail\VillaInquiryNotification;
use App\Mail\VillaInquiryConfirmation;

class ContactController extends Controller
{
    // Configurazioni villette
    private $villasConfig = [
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

    // Invia richiesta per villetta
    public function sendVillaInquiry(Request $request, $villa = null)
    {
        // Rate limiting
        $ip = $request->ip();
        $rateLimitKey = 'villa_inquiry_' . $ip;
        
        if (Cache::has($rateLimitKey)) {
            return response()->json([
                'success' => false,
                'message' => 'Troppe richieste. Attendi 5 minuti prima di inviare una nuova richiesta.'
            ], 429);
        }

        Cache::put($rateLimitKey, true, now()->addMinutes(5));

        Log::info('INIZIO RICHIESTA VILLETTA', [
            'villa_param' => $villa,
            'email' => $request->input('email'),
            'ip' => $ip,
            'url' => $request->fullUrl(),
            'method' => $request->method()
        ]);

        // Determina la villetta
        $villaSlug = $villa ?? $request->input('villa_type');
        
        if (!isset($this->villasConfig[$villaSlug])) {
            Log::warning('Villetta non valida', ['villa_slug' => $villaSlug]);
            return response()->json([
                'success' => false,
                'message' => 'Villetta non valida. Le villette disponibili sono: ' . 
                            implode(', ', array_column($this->villasConfig, 'name'))
            ], 400);
        }
        
        $villaConfig = $this->villasConfig[$villaSlug];

        // Sanitizzazione del messaggio
        $cleanMessage = strip_tags($request->messaggio);
        $cleanMessage = htmlspecialchars($cleanMessage, ENT_QUOTES, 'UTF-8');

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
            Log::warning('Validazione fallita', ['error' => $firstError]);
            return response()->json([
                'success' => false,
                'message' => $firstError
            ], 422);
        }

        try {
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
                'message' => $cleanMessage,
                'privacy_accepted' => (bool) $request->privacy,
                'language' => $request->input('lingua', 'it'),
                'status' => 'new',
                'source_ip' => $ip,
                'user_agent' => $request->userAgent(),
                'metadata' => [
                    'form_subject' => $request->input('subject', 'Richiesta informazioni'),
                    'referrer' => $request->headers->get('referer'),
                    'browser' => $this->getBrowserInfo($request->userAgent()),
                    'raw_data_received' => $request->except(['messaggio', 'privacy'])
                ]
            ];
            
            $inquiry = VillaInquiry::create($inquiryData);

            Log::info('Inquiry salvato nel DB', [
                'id' => $inquiry->id,
                'villa' => $villaSlug,
                'email' => $request->email
            ]);

            // Variabili per tracciare stato invio email
            $emailStatus = [
                'confirmation_sent' => false,
                'confirmation_error' => null,
                'notification_sent' => false,
                'notification_error' => null
            ];

            // 1. Invia email di conferma all'utente
            try {
                $confirmationMail = new VillaInquiryConfirmation($inquiry, $villaConfig);
                
                // Primo tentativo con configurazione normale
                $result = $this->sendEmailSafely($request->email, $confirmationMail, 'conferma');
                
                if ($result['success']) {
                    $emailStatus['confirmation_sent'] = true;
                    Log::info('Email conferma inviata', [
                        'to' => $request->email,
                        'inquiry_id' => $inquiry->id
                    ]);
                } else {
                    $emailStatus['confirmation_error'] = $result['error'];
                    // Secondo tentativo con configurazione alternativa
                    Log::warning('Primo tentativo email fallito, provo configurazione alternativa', [
                        'error' => $result['error']
                    ]);
                    $result = $this->sendEmailWithAlternativeConfig($request->email, $confirmationMail, 'conferma', $result['error']);
                    if ($result['success']) {
                        $emailStatus['confirmation_sent'] = true;
                        Log::info('Email conferma inviata con configurazione alternativa');
                    } else {
                        $emailStatus['confirmation_error'] .= ' | Alternativa: ' . $result['error'];
                    }
                }
                
            } catch (\Exception $e) {
                $emailStatus['confirmation_error'] = $e->getMessage();
                Log::error('Errore invio email conferma', [
                    'error' => $e->getMessage(),
                    'to' => $request->email,
                    'inquiry_id' => $inquiry->id
                ]);
            }

            // 2. Invia email di notifica all'amministratore
            try {
                $notificationMail = new VillaInquiryNotification($inquiry, $villaConfig);
                
                // Primo tentativo con configurazione normale
                $result = $this->sendEmailSafely($villaConfig['admin_email'], $notificationMail, 'notifica');
                
                if ($result['success']) {
                    $emailStatus['notification_sent'] = true;
                    Log::info('Email notifica inviata', [
                        'to' => $villaConfig['admin_email'],
                        'inquiry_id' => $inquiry->id
                    ]);
                } else {
                    $emailStatus['notification_error'] = $result['error'];
                    // Secondo tentativo con configurazione alternativa
                    Log::warning('Primo tentativo notifica fallito, provo configurazione alternativa', [
                        'error' => $result['error']
                    ]);
                    $result = $this->sendEmailWithAlternativeConfig($villaConfig['admin_email'], $notificationMail, 'notifica', $result['error']);
                    if ($result['success']) {
                        $emailStatus['notification_sent'] = true;
                        Log::info('Email notifica inviata con configurazione alternativa');
                    } else {
                        $emailStatus['notification_error'] .= ' | Alternativa: ' . $result['error'];
                    }
                }
                
            } catch (\Exception $e) {
                $emailStatus['notification_error'] = $e->getMessage();
                Log::error('Errore invio email notifica', [
                    'error' => $e->getMessage(),
                    'to' => $villaConfig['admin_email'],
                    'inquiry_id' => $inquiry->id
                ]);
            }

            // Determina messaggio di risposta
            $message = $this->getResponseMessage($emailStatus);

            return response()->json([
                'success' => true,
                'message' => $message,
                'inquiry_id' => $inquiry->id,
                'email_status' => $emailStatus
            ], 200);
            
        } catch (\Exception $e) {
            Log::error('Errore generale sendVillaInquiry', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'villa_slug' => $villaSlug,
                'email' => $request->input('email')
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Si è verificato un errore interno. Riprova più tardi.',
                'support_id' => 'ERR-' . time()
            ], 500);
        }
    }
    
    // Helper per determinare il messaggio di risposta
    private function getResponseMessage($emailStatus)
    {
        if ($emailStatus['confirmation_sent']) {
            return 'Richiesta inviata con successo! Ti abbiamo inviato una email di conferma.';
        } elseif ($emailStatus['notification_sent']) {
            return 'Richiesta ricevuta! Ti contatteremo presto.';
        } else {
            return 'Richiesta ricevuta! A causa di un problema tecnico temporaneo, non abbiamo potuto inviare la conferma email. Ti contatteremo comunque al più presto.';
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
        Log::info("Tentativo invio email", ['type' => $type, 'to' => $to]);
        
        try {
            // Verifica configurazione
            $this->verifyMailConfig();

            // Imposta timeout
            $originalTimeout = ini_get('default_socket_timeout');
            ini_set('default_socket_timeout', 30);
            
            // Usa mailer specifico per maggiore controllo
            Mail::mailer('smtp')->to($to)->send($mailable);
            
            ini_set('default_socket_timeout', $originalTimeout);
            
            Log::info("Email inviata con successo", ['type' => $type, 'to' => $to]);
            
            return ['success' => true, 'error' => null];
            
        } catch (\Exception $e) {
            if (isset($originalTimeout)) {
                ini_set('default_socket_timeout', $originalTimeout);
            }
            
            $errorMsg = $e->getMessage();
            Log::error("Errore invio email {$type}", [
                'error' => $errorMsg,
                'to' => $to,
                'exception_class' => get_class($e)
            ]);
            
            return ['success' => false, 'error' => $errorMsg];
        }
    }
    
    // Configurazione alternativa per Google SMTP (fallback)
    private function sendEmailWithAlternativeConfig($to, $mailable, $type, $originalError)
    {
        Log::info("Tentativo con configurazione alternativa", ['type' => $type, 'to' => $to]);
        
        try {
            // Configurazione alternativa - usa porta 587 con TLS
            config([
                'mail.mailers.smtp.host' => 'smtp.gmail.com',
                'mail.mailers.smtp.port' => 587,
                'mail.mailers.smtp.encryption' => 'tls',
                'mail.mailers.smtp.username' => env('MAIL_USERNAME'),
                'mail.mailers.smtp.password' => env('MAIL_PASSWORD'),
                'mail.mailers.smtp.timeout' => 30,
                'mail.from.address' => env('MAIL_FROM_ADDRESS'),
                'mail.from.name' => env('MAIL_FROM_NAME', 'Methe Resort'),
            ]);

            // Imposta timeout
            $originalTimeout = ini_get('default_socket_timeout');
            ini_set('default_socket_timeout', 30);
            
            Mail::mailer('smtp')->to($to)->send($mailable);
            
            ini_set('default_socket_timeout', $originalTimeout);
            
            Log::info("Email inviata con configurazione alternativa", ['type' => $type, 'to' => $to]);
            
            return ['success' => true, 'error' => null];
            
        } catch (\Exception $e) {
            if (isset($originalTimeout)) {
                ini_set('default_socket_timeout', $originalTimeout);
            }
            
            Log::error("Errore anche con configurazione alternativa", [
                'error' => $e->getMessage(),
                'original_error' => $originalError,
                'to' => $to
            ]);
            
            return ['success' => false, 'error' => $e->getMessage()];
        }
    }
    
    // Verifica configurazione mail
    private function verifyMailConfig()
    {
        $requiredConfigs = [
            'MAIL_HOST' => config('mail.mailers.smtp.host'),
            'MAIL_USERNAME' => config('mail.mailers.smtp.username'),
            'MAIL_PASSWORD' => config('mail.mailers.smtp.password'),
            'MAIL_FROM_ADDRESS' => config('mail.from.address'),
        ];
        
        foreach ($requiredConfigs as $key => $value) {
            if (empty($value)) {
                throw new \Exception("Configurazione email mancante: {$key}");
            }
        }
    }
    
    // API per ottenere la lista delle villette disponibili
    public function getAvailableVillas()
    {
        $villas = [];
        foreach ($this->villasConfig as $slug => $config) {
            $villas[$slug] = [
                'name' => $config['name'],
                'slug' => $slug,
                'description' => $this->getVillaDescription($slug)
            ];
        }
        
        return response()->json([
            'success' => true,
            'data' => $villas
        ]);
    }
    
    // Helper per descrizione villette
    private function getVillaDescription($slug)
    {
        $descriptions = [
            'malvasia' => 'Villetta di lusso con vista panoramica',
            'negroamaro' => 'Villetta con piscina privata',
            'primitivo' => 'Villetta familiare con giardino',
            'minutolo' => 'Villetta romantica per coppie',
            'verdeca' => 'Villetta con spa privata',
        ];
        
        return $descriptions[$slug] ?? 'Villetta esclusiva Methe Resort';
    }
}