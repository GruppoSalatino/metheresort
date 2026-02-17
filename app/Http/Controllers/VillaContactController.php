<?php

namespace App\Http\Controllers;

use App\Models\VillaInquiry;
use App\Mail\VillaInquiryNotification;
use App\Mail\VillaInquiryConfirmation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;

class VillaContactController extends Controller
{
    // Configurazioni villette
    private $villasConfig = [
        'malvasia' => [
            'name' => 'Malvasia',
            'admin_email' => 'metheresort@gmail.com',
            'reply_to' => 'metheresort@gmail.com'
        ],
        'negroamaro' => [
            'name' => 'Negroamaro',
            'admin_email' => 'metheresort@gmail.com',
            'reply_to' => 'metheresort@gmail.com'
        ],
        'primitivo' => [
            'name' => 'Primitivo',
            'admin_email' => 'metheresort@gmail.com',
            'reply_to' => 'metheresort@gmail.com'
        ],
        'minutolo' => [
            'name' => 'Minutolo',
            'admin_email' => 'metheresort@gmail.com',
            'reply_to' => 'metheresort@gmail.com'
        ],
        'verdeca' => [
            'name' => 'Verdeca',
            'admin_email' => 'metheresort@gmail.com',
            'reply_to' => 'metheresort@gmail.com'
        ],
    ];

    /**
     * Traduzioni per i messaggi di risposta con rate limiting a 7 richieste
    */
    private function getResponseMessages($locale = 'it')
    {
        $messages = [
            'it' => [
                // Rate limiting messages
                'rate_limit' => 'Troppe richieste. Attendi 1 minuto prima di inviare una nuova richiesta.',
                'rate_limit_exceeded' => 'Hai superato il numero massimo di richieste (7). Per motivi di sicurezza, sei stato temporaneamente bloccato per 60 minuti.',
                'rate_limit_blocked' => 'Sei temporaneamente bloccato per aver superato il limite di richieste. Riprova tra 60 minuti.',
                
                // Villa validation
                'invalid_villa' => 'Villetta non valida. Le villette disponibili sono: ',
                'validation_failed' => 'Si è verificato un errore di validazione.',
                
                // Success messages
                'success_with_confirmation' => 'Richiesta inviata con successo! Ti abbiamo inviato una email di conferma.',
                'success_without_confirmation' => 'Richiesta ricevuta! Ti contatteremo presto.',
                'success_with_error' => 'Richiesta ricevuta! A causa di un problema tecnico temporaneo, non abbiamo potuto inviare la conferma email. Ti contatteremo comunque al più presto.',
                
                // Error messages
                'internal_error' => 'Si è verificato un errore interno. Riprova più tardi.',
                
                // Validation messages
                'privacy_required' => 'Devi accettare la privacy policy',
                'email_required' => 'L\'email è obbligatoria',
                'email_invalid' => 'Inserisci un\'email valida',
                'name_required' => 'Il nome è obbligatorio',
                'surname_required' => 'Il cognome è obbligatorio',
                'message_required' => 'Il messaggio è obbligatorio',
                'checkin_future' => 'La data di check-in non può essere nel passato',
                'checkout_after_checkin' => 'La data di check-out deve essere successiva al check-in'
            ],
            
            'en' => [
                // Rate limiting messages
                'rate_limit' => 'Too many requests. Please wait 1 minute before sending a new request.',
                'rate_limit_exceeded' => 'You have exceeded the maximum number of requests (7). For security reasons, you have been temporarily blocked for 60 minutes.',
                'rate_limit_blocked' => 'You are temporarily blocked for exceeding the request limit. Please try again in 60 minutes.',
                
                // Villa validation
                'invalid_villa' => 'Invalid villa. Available villas are: ',
                'validation_failed' => 'A validation error occurred.',
                
                // Success messages
                'success_with_confirmation' => 'Request sent successfully! We have sent you a confirmation email.',
                'success_without_confirmation' => 'Request received! We will contact you soon.',
                'success_with_error' => 'Request received! Due to a temporary technical issue, we could not send the confirmation email. We will still contact you as soon as possible.',
                
                // Error messages
                'internal_error' => 'An internal error occurred. Please try again later.',
                
                // Validation messages
                'privacy_required' => 'You must accept the privacy policy',
                'email_required' => 'Email is required',
                'email_invalid' => 'Please enter a valid email',
                'name_required' => 'First name is required',
                'surname_required' => 'Last name is required',
                'message_required' => 'Message is required',
                'checkin_future' => 'Check-in date cannot be in the past',
                'checkout_after_checkin' => 'Check-out date must be after check-in'
            ],
            
            'fr' => [
                // Rate limiting messages
                'rate_limit' => 'Trop de demandes. Veuillez attendre 1 minute avant d\'envoyer une nouvelle demande.',
                'rate_limit_exceeded' => 'Vous avez dépassé le nombre maximum de demandes (7). Pour des raisons de sécurité, vous avez été temporairement bloqué pour 60 minutes.',
                'rate_limit_blocked' => 'Vous êtes temporairement bloqué pour avoir dépassé la limite de demandes. Veuillez réessayer dans 60 minutes.',
                
                // Villa validation
                'invalid_villa' => 'Villa non valide. Les villas disponibles sont : ',
                'validation_failed' => 'Une erreur de validation s\'est produite.',
                
                // Success messages
                'success_with_confirmation' => 'Demande envoyée avec succès ! Nous vous avons envoyé un email de confirmation.',
                'success_without_confirmation' => 'Demande reçue ! Nous vous contacterons bientôt.',
                'success_with_error' => 'Demande reçue ! En raison d\'un problème technique temporaire, nous n\'avons pas pu envoyer l\'email de confirmation. Nous vous contacterons néanmoins dès que possible.',
                
                // Error messages
                'internal_error' => 'Une erreur interne s\'est produite. Veuillez réessayer plus tard.',
                
                // Validation messages
                'privacy_required' => 'Vous devez accepter la politique de confidentialité',
                'email_required' => 'L\'email est obligatoire',
                'email_invalid' => 'Veuillez saisir une adresse email valide',
                'name_required' => 'Le prénom est obligatoire',
                'surname_required' => 'Le nom est obligatoire',
                'message_required' => 'Le message est obligatoire',
                'checkin_future' => 'La date d\'arrivée ne peut pas être dans le passé',
                'checkout_after_checkin' => 'La date de départ doit être postérieure à la date d\'arrivée'
            ],
            
            'de' => [
                // Rate limiting messages
                'rate_limit' => 'Zu viele Anfragen. Bitte warten Sie 1 Minute, bevor Sie eine neue Anfrage senden.',
                'rate_limit_exceeded' => 'Sie haben die maximale Anzahl von Anfragen (7) überschritten. Aus Sicherheitsgründen wurden Sie für 60 Minuten vorübergehend gesperrt.',
                'rate_limit_blocked' => 'Sie wurden wegen Überschreitung des Anfragenlimits vorübergehend gesperrt. Bitte versuchen Sie es in 60 Minuten erneut.',
                
                // Villa validation
                'invalid_villa' => 'Ungültige Villa. Verfügbare Villen sind: ',
                'validation_failed' => 'Ein Validierungsfehler ist aufgetreten.',
                
                // Success messages
                'success_with_confirmation' => 'Anfrage erfolgreich gesendet! Wir haben Ihnen eine Bestätigungs-E-Mail geschickt.',
                'success_without_confirmation' => 'Anfrage erhalten! Wir werden Sie bald kontaktieren.',
                'success_with_error' => 'Anfrage erhalten! Aufgrund eines vorübergehenden technischen Problems konnten wir die Bestätigungs-E-Mail nicht senden. Wir werden Sie trotzdem so schnell wie möglich kontaktieren.',
                
                // Error messages
                'internal_error' => 'Ein interner Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.',
                
                // Validation messages
                'privacy_required' => 'Sie müssen die Datenschutzerklärung akzeptieren',
                'email_required' => 'E-Mail ist erforderlich',
                'email_invalid' => 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
                'name_required' => 'Vorname ist erforderlich',
                'surname_required' => 'Nachname ist erforderlich',
                'message_required' => 'Nachricht ist erforderlich',
                'checkin_future' => 'Das Check-in-Datum darf nicht in der Vergangenheit liegen',
                'checkout_after_checkin' => 'Das Check-out-Datum muss nach dem Check-in-Datum liegen'
            ]
        ];

        return $messages[$locale] ?? $messages['it'];
    }

    /**
     * Invia richiesta per villetta - VERSIONE SENZA LOOP CON RATE LIMITING A 7 RICHIESTE
    */
    public function sendVillaInquiry(Request $request, $villa = null)
    {
        // Determina lingua
        $locale = $request->input('lingua', 'it');
        $messages = $this->getResponseMessages($locale);

        // Rate limiting - protezione da spam con contatore a 7 richieste
        $ip = $request->ip();
        $rateLimitKey = 'villa_inquiry_count_' . $ip;
        $rateLimitBlockKey = 'villa_inquiry_block_' . $ip;
        
        // Controlla se l'IP è già bloccato
        if (Cache::has($rateLimitBlockKey)) {
            $blockExpiration = Cache::get($rateLimitBlockKey . '_expires_at', 'per un periodo');
            
            Log::warning('Tentativo di richiesta da IP bloccato', [
                'ip' => $ip,
                'villa' => $villa ?? $request->input('villa_type'),
                'email' => $request->input('email')
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $messages['rate_limit_blocked'] ?? 'Hai superato il numero massimo di tentativi. Riprova più tardi.',
                'blocked' => true
            ], 429);
        }
        
        // Incrementa o inizializza il contatore
        $currentCount = Cache::get($rateLimitKey, 0);
        $currentCount++;
        
        // Se ha raggiunto 7 richieste, blocca per 60 minuti
        if ($currentCount >= 7) {
            // Blocca l'IP per 60 minuti
            Cache::put($rateLimitBlockKey, true, now()->addMinutes(60));
            Cache::put($rateLimitBlockKey . '_expires_at', now()->addMinutes(60)->format('d/m/Y H:i'), now()->addMinutes(60));
            
            // Elimina il contatore (opzionale)
            Cache::forget($rateLimitKey);
            
            Log::warning('IP bloccato per superamento limite richieste', [
                'ip' => $ip,
                'tentativi' => $currentCount,
                'blocco_scade' => now()->addMinutes(60)->format('d/m/Y H:i:s')
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $messages['rate_limit_exceeded'] ?? 'Hai superato il numero massimo di richieste consentite (7). Sei stato bloccato per 60 minuti.',
                'blocked' => true
            ], 429);
        }
        
        // Aggiorna il contatore con scadenza di 60 minuti
        Cache::put($rateLimitKey, $currentCount, now()->addMinutes(60));
        
        // Log per monitoraggio rate limiting
        Log::info('Rate limiting contatore', [
            'ip' => $ip,
            'tentativi_correnti' => $currentCount,
            'max_consentiti' => 7,
            'rimanenti' => 7 - $currentCount,
            'villa' => $villa ?? $request->input('villa_type'),
            'email' => $request->input('email')
        ]);

        // Se siamo qui, il rate limiting è passato (meno di 7 tentativi)
        Log::info('INIZIO RICHIESTA VILLETTA', [
            'villa_param' => $villa,
            'email' => $request->input('email'),
            'ip' => $ip,
            'locale' => $locale,
            'tentativi' => $currentCount . '/7'
        ]);

        // Determina la villetta
        $villaSlug = $villa ?? $request->input('villa_type');
        
        if (!isset($this->villasConfig[$villaSlug])) {
            Log::warning('Villetta non valida', ['villa_slug' => $villaSlug]);
            return response()->json([
                'success' => false,
                'message' => $messages['invalid_villa'] . 
                            implode(', ', array_column($this->villasConfig, 'name'))
            ], 400);
        }
        
        $villaConfig = $this->villasConfig[$villaSlug];

        // Sanitizzazione del messaggio
        $cleanMessage = strip_tags($request->messaggio ?? $request->message ?? '');

        // Validazione
        $validator = Validator::make($request->all(), [
            'nome' => 'required_without:name|string|max:100',
            'name' => 'required_without:nome|string|max:100',
            'cognome' => 'required_without:surname|string|max:100',
            'surname' => 'required_without:cognome|string|max:100',
            'email' => 'required|email|max:150',
            'telefono' => 'nullable|string|max:20',
            'phone' => 'nullable|string|max:20',
            'data_inizio' => 'nullable|date|after_or_equal:today',
            'check_in' => 'nullable|date|after_or_equal:today',
            'data_fine' => 'nullable|date|after:data_inizio',
            'check_out' => 'nullable|date|after:check_in',
            'messaggio' => 'required_without:message|string|min:10|max:2000',
            'message' => 'required_without:messaggio|string|min:10|max:2000',
            'privacy' => 'required|accepted',
            'villa_type' => 'required|string'
        ], [
            'nome.required_without' => $messages['name_required'],
            'name.required_without' => $messages['name_required'],
            'cognome.required_without' => $messages['surname_required'],
            'surname.required_without' => $messages['surname_required'],
            'email.required' => $messages['email_required'],
            'email.email' => $messages['email_invalid'],
            'messaggio.required_without' => $messages['message_required'],
            'message.required_without' => $messages['message_required'],
            'privacy.accepted' => $messages['privacy_required'],
            'data_inizio.after_or_equal' => $messages['checkin_future'],
            'check_in.after_or_equal' => $messages['checkin_future'],
            'data_fine.after' => $messages['checkout_after_checkin'],
            'check_out.after' => $messages['checkout_after_checkin']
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
            // Prepara i dati per il salvataggio
            $nome = $request->nome ?? $request->name;
            $cognome = $request->cognome ?? $request->surname;
            $telefono = $request->telefono ?? $request->phone;
            $checkin = $request->data_inizio ?? $request->check_in;
            $checkout = $request->data_fine ?? $request->check_out;
            $messaggio = $request->messaggio ?? $request->message;

            // Salva nel database - DISATTIVANDO GLI EVENTI
            $inquiryData = [
                'villa_name' => $villaConfig['name'],
                'villa_slug' => $villaSlug,
                'name' => $nome,
                'surname' => $cognome,
                'email' => $request->email,
                'phone' => $telefono,
                'checkin_date' => $checkin,
                'checkout_date' => $checkout,
                'message' => strip_tags($messaggio),
                'privacy_accepted' => (bool) $request->privacy,
                'language' => $locale,
                'status' => 'new',
                'source_ip' => $ip,
                'user_agent' => $request->userAgent(),
                'metadata' => [
                    'form_subject' => $request->input('subject', 'Richiesta informazioni'),
                    'referrer' => $request->headers->get('referer'),
                    'browser' => $this->getBrowserInfo($request->userAgent()),
                    'emails_sent' => [], // Array per tracciare email inviate
                    'created_at' => now()->toIso8601String(),
                    'rate_limit' => [
                        'attempts' => $currentCount,
                        'remaining' => 7 - $currentCount
                    ]
                ]
            ];
            
            // CREAZIONE SENZA EVENTI - previene qualsiasi observer/listener
            $inquiry = VillaInquiry::withoutEvents(function () use ($inquiryData) {
                return VillaInquiry::create($inquiryData);
            });

            Log::info('Inquiry salvato nel DB', [
                'id' => $inquiry->id,
                'villa' => $villaSlug,
                'email' => $request->email,
                'rate_limit_attempt' => $currentCount . '/7'
            ]);

            // Variabili per tracciare stato invio email
            $emailStatus = [
                'confirmation_sent' => false,
                'confirmation_error' => null,
                'notification_sent' => false,
                'notification_error' => null
            ];

            // UNICO TENTATIVO DI INVIO - senza retry automatici
            // Se fallisce, non riprova automaticamente per evitare loop
            
            // 1. Email di conferma all'utente (SOLO UN TENTATIVO)
            try {
                $confirmationMail = new VillaInquiryConfirmation($inquiry, $villaConfig, $locale);
                
                // Imposta timeout basso per evitare blocchi
                $originalTimeout = ini_get('default_socket_timeout');
                ini_set('default_socket_timeout', 15);
                
                Mail::to($request->email)->send($confirmationMail);
                
                ini_set('default_socket_timeout', $originalTimeout);
                
                $emailStatus['confirmation_sent'] = true;
                
                // Registra l'invio nei metadata (SENZA ri-salvare il modello con events)
                $this->markEmailAsSentWithoutEvents($inquiry, 'confirmation');
                
                Log::info('Email conferma inviata', [
                    'to' => $request->email,
                    'inquiry_id' => $inquiry->id
                ]);
                
            } catch (\Exception $e) {
                // Ripristina timeout in caso di errore
                if (isset($originalTimeout)) {
                    ini_set('default_socket_timeout', $originalTimeout);
                }
                
                $emailStatus['confirmation_error'] = $e->getMessage();
                
                Log::error('Errore invio email conferma (singolo tentativo)', [
                    'error' => $e->getMessage(),
                    'to' => $request->email,
                    'inquiry_id' => $inquiry->id
                ]);
            }

            // 2. Email di notifica all'amministratore (SOLO UN TENTATIVO)
            try {
                $notificationMail = new VillaInquiryNotification($inquiry, $villaConfig, 'it');
                
                // Imposta timeout basso per evitare blocchi
                $originalTimeout = ini_get('default_socket_timeout');
                ini_set('default_socket_timeout', 15);
                
                Mail::to($villaConfig['admin_email'])->send($notificationMail);
                
                ini_set('default_socket_timeout', $originalTimeout);
                
                $emailStatus['notification_sent'] = true;
                
                // Registra l'invio nei metadata (SENZA ri-salvare il modello con events)
                $this->markEmailAsSentWithoutEvents($inquiry, 'notification');
                
                Log::info('Email notifica inviata', [
                    'to' => $villaConfig['admin_email'],
                    'inquiry_id' => $inquiry->id
                ]);
                
            } catch (\Exception $e) {
                // Ripristina timeout in caso di errore
                if (isset($originalTimeout)) {
                    ini_set('default_socket_timeout', $originalTimeout);
                }
                
                $emailStatus['notification_error'] = $e->getMessage();
                
                Log::error('Errore invio email notifica (singolo tentativo)', [
                    'error' => $e->getMessage(),
                    'to' => $villaConfig['admin_email'],
                    'inquiry_id' => $inquiry->id
                ]);
            }

            // Determina messaggio di risposta in base allo stato email
            $message = $this->getResponseMessage($emailStatus, $locale);

            return response()->json([
                'success' => true,
                'message' => $message,
                'inquiry_id' => $inquiry->id,
                'rate_limit' => [
                    'attempts' => $currentCount,
                    'remaining' => 7 - $currentCount
                ]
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
                'message' => $messages['internal_error']
            ], 500);
        }
    }

    /**
     * Marca email come inviata SENZA attivare eventi
    */
    private function markEmailAsSentWithoutEvents($inquiry, $type)
    {
        try {
            $metadata = $inquiry->metadata ?? [];
            $metadata['emails_sent'] = $metadata['emails_sent'] ?? [];
            $metadata['emails_sent'][$type] = now()->toIso8601String();
            $metadata['email_sent_count'] = ($metadata['email_sent_count'] ?? 0) + 1;
            
            // Aggiorna direttamente senza eventi
            VillaInquiry::withoutEvents(function () use ($inquiry, $metadata) {
                VillaInquiry::where('id', $inquiry->id)
                    ->update(['metadata' => $metadata]);
            });
            
        } catch (\Exception $e) {
            Log::warning('Errore nel marcare email come inviata', [
                'inquiry_id' => $inquiry->id,
                'type' => $type,
                'error' => $e->getMessage()
            ]);
        }
    }
    
    // Helper per inviare email in modo sicuro
    private function sendEmailSafely($to, $mailable, $type)
    {
        Log::info("Tentativo invio email", ['type' => $type, 'to' => $to]);

        try {
            // Imposta timeout
            $originalTimeout = ini_get('default_socket_timeout');
            ini_set('default_socket_timeout', 30);

            Mail::to($to)->send($mailable);

            ini_set('default_socket_timeout', $originalTimeout);

            Log::info("Email inviata con successo", ['type' => $type, 'to' => $to]);

            return ['success' => true, 'error' => null];

        } catch (\Exception $e) {
            if (isset($originalTimeout)) {
                ini_set('default_socket_timeout', $originalTimeout);
            }

            Log::error("Errore invio email {$type}", [
                'error' => $e->getMessage(),
                'to' => $to,
                'exception_class' => get_class($e)
            ]);

            return ['success' => false, 'error' => $e->getMessage()];
        }
    }
    
    // Helper per determinare il messaggio di risposta
    private function getResponseMessage($emailStatus, $locale = 'it')
    {
        $messages = $this->getResponseMessages($locale);
        
        if ($emailStatus['confirmation_sent']) {
            return $messages['success_with_confirmation'];
        } elseif ($emailStatus['notification_sent']) {
            return $messages['success_without_confirmation'];
        } else {
            return $messages['success_with_error'];
        }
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
    
    // API per ottenere la lista delle villette disponibili
    public function getAvailableVillas(Request $request)
    {
        $locale = $request->input('locale', 'it');
        
        $villas = [];
        foreach ($this->villasConfig as $slug => $config) {
            $villas[$slug] = [
                'name' => $config['name'],
                'slug' => $slug,
                'description' => $this->getVillaDescription($slug, $locale)
            ];
        }
        
        return response()->json([
            'success' => true,
            'data' => $villas
        ]);
    }
    
    // Helper per descrizione villette tradotte
    private function getVillaDescription($slug, $locale = 'it')
    {
        $descriptions = [
            'it' => [
                'malvasia' => 'Villetta di lusso con vista panoramica',
                'negroamaro' => 'Villetta con SPA privata',
                'primitivo' => 'Villetta familiare con giardino',
                'minutolo' => 'Villetta romantica per coppie',
                'verdeca' => 'Villetta con piscina e relax',
            ],
            'en' => [
                'malvasia' => 'Luxury villa with panoramic view',
                'negroamaro' => 'Villa with private SPA',
                'primitivo' => 'Family villa with garden',
                'minutolo' => 'Romantic villa for couples',
                'verdeca' => 'Villa with pool and relaxation',
            ],
            'fr' => [
                'malvasia' => 'Villa de luxe avec vue panoramique',
                'negroamaro' => 'Villa avec SPA privé',
                'primitivo' => 'Villa familiale avec jardin',
                'minutolo' => 'Villa romantique pour couples',
                'verdeca' => 'Villa avec piscine et détente',
            ],
            'de' => [
                'malvasia' => 'Luxusvilla mit Panoramablick',
                'negroamaro' => 'Villa mit privater SPA',
                'primitivo' => 'Familienvilla mit Garten',
                'minutolo' => 'Romantische Villa für Paare',
                'verdeca' => 'Villa mit Pool und Entspannung',
            ]
        ];
        
        return $descriptions[$locale][$slug] ?? 
               $descriptions['it'][$slug] ?? 
               'Villetta esclusiva Methe Resort';
    }
    
    /**
     * API per ottenere richieste (admin)
    */
    public function getInquiries(Request $request)
    {
        try {
            $query = VillaInquiry::query();
            
            // Applica filtri
            if ($request->filled('search')) {
                $search = $request->search;
                $query->where(function($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                    ->orWhere('surname', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('villa_name', 'like', "%{$search}%")
                    ->orWhere('message', 'like', "%{$search}%");
                });
            }
            
            if ($request->filled('status')) {
                $query->where('status', $request->status);
            }
            
            if ($request->filled('villa')) {
                $query->where('villa_slug', $request->villa);
            }
            
            if ($request->filled('date_from')) {
                $query->whereDate('created_at', '>=', $request->date_from);
            }
            
            if ($request->filled('date_to')) {
                $query->whereDate('created_at', '<=', $request->date_to);
            }
            
            if ($request->filled('checkin_from')) {
                $query->whereDate('checkin_date', '>=', $request->checkin_from);
            }
            
            if ($request->filled('checkin_to')) {
                $query->whereDate('checkin_date', '<=', $request->checkin_to);
            }
            
            // Ordina per data (più recenti prima)
            $query->orderBy('created_at', 'desc');
            
            // Paginazione
            $perPage = $request->input('per_page', 15);
            $inquiries = $query->paginate($perPage);
            
            // Statistiche COMPLETE
            $stats = [
                'total' => VillaInquiry::count(),
                'new' => VillaInquiry::where('status', 'new')->count(),
                'read' => VillaInquiry::where('status', 'read')->count(),
                'replied' => VillaInquiry::where('status', 'replied')->count(),
                'archived' => VillaInquiry::where('status', 'archived')->count(),
                'trashed' => VillaInquiry::onlyTrashed()->count(),
            ];
            
            return response()->json([
                'success' => true,
                'data' => $inquiries,
                'stats' => $stats
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore nel recupero richieste: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel caricamento delle richieste'
            ], 500);
        }
    }
    
    /**
     * Mostra singola richiesta
    */
    public function showInquiry($id)
    {
        try {
            $inquiry = VillaInquiry::withTrashed()->findOrFail($id);
            
            // Se è nuova, imposta come letta automaticamente
            if ($inquiry->status === 'new' && !$inquiry->trashed()) {
                VillaInquiry::withoutEvents(function () use ($id) {
                    VillaInquiry::where('id', $id)->update([
                        'status' => 'read',
                        'updated_at' => now()
                    ]);
                });
                
                // Ricarica il modello con i dati aggiornati
                $inquiry->refresh();
            }
            
            // Formatta le date per il frontend
            $inquiry->formatted_checkin = $inquiry->checkin_date ? 
                $inquiry->checkin_date->format('d/m/Y') : null;
            $inquiry->formatted_checkout = $inquiry->checkout_date ? 
                $inquiry->checkout_date->format('d/m/Y') : null;
            $inquiry->formatted_created = $inquiry->created_at->format('d/m/Y H:i');
            $inquiry->stay_days = $inquiry->stay_days;
            
            return response()->json([
                'success' => true,
                'data' => $inquiry
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore nel recupero richiesta: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Richiesta non trovata'
            ], 404);
        }
    }
    
    /**
     * Aggiorna status richiesta
    */
    public function updateStatus(Request $request, $id)
    {
        try {
            $request->validate([
                'status' => 'required|in:new,read,replied,archived'
            ]);
            
            $inquiry = VillaInquiry::findOrFail($id);
            $inquiry->update(['status' => $request->status]);
            
            Log::info('Status richiesta aggiornato', [
                'id' => $id,
                'status' => $request->status
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Status aggiornato con successo'
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore aggiornamento status: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nell\'aggiornamento dello status'
            ], 500);
        }
    }

    // Statistcihe
    public function getStats()
    {
        try {
            $stats = [
                'total' => VillaInquiry::count(),
                'new' => VillaInquiry::where('status', 'new')->count(),
                'read' => VillaInquiry::where('status', 'read')->count(),
                'replied' => VillaInquiry::where('status', 'replied')->count(),
                'archived' => VillaInquiry::where('status', 'archived')->count(),
                'trashed' => VillaInquiry::onlyTrashed()->count(),
            ];
            
            Log::info('Statistiche richieste caricate', $stats);
            
            return response()->json([
                'success' => true,
                'stats' => $stats
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore nel recupero statistiche: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel caricamento delle statistiche'
            ], 500);
        }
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

    /**
     * Soft delete - Sposta richiesta nel cestino
    */
    public function destroy($id)
    {
        try {
            // Usa withTrashed() per trovare anche quelle già cancellate
            $inquiry = VillaInquiry::withTrashed()->find($id);
            
            if (!$inquiry) {
                return response()->json([
                    'success' => false,
                    'message' => 'Richiesta non trovata (ID: ' . $id . ')'
                ], 404);
            }
            
            // Se è già stata cancellata, restituisci un messaggio appropriato
            if ($inquiry->trashed()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Questa richiesta è già nel cestino'
                ], 400);
            }
            
            $inquiry->delete();
            
            Log::info('Richiesta spostata nel cestino', [
                'inquiry_id' => $id,
                'name' => $inquiry->full_name,
                'villa' => $inquiry->villa_name
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Richiesta spostata nel cestino!'
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore soft delete richiesta: ' . $e->getMessage(), [
                'id' => $id,
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nell\'eliminazione: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Ripristina richiesta dal cestino
    */
    public function restore($id)
    {
        try {
            $inquiry = VillaInquiry::withTrashed()->find($id);
            
            if (!$inquiry) {
                return response()->json([
                    'success' => false,
                    'message' => 'Richiesta non trovata (ID: ' . $id . ')'
                ], 404);
            }
            
            if (!$inquiry->trashed()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Questa richiesta non è nel cestino'
                ], 400);
            }
            
            $inquiry->restore();
            
            Log::info('Richiesta ripristinata dal cestino', [
                'inquiry_id' => $id
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Richiesta ripristinata dal cestino!'
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore ripristino richiesta: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel ripristino: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Elimina definitivamente richiesta
    */
    public function forceDelete($id)
    {
        try {
            $inquiry = VillaInquiry::withTrashed()->find($id);
            
            if (!$inquiry) {
                return response()->json([
                    'success' => false,
                    'message' => 'Richiesta non trovata (ID: ' . $id . ')'
                ], 404);
            }
            
            // Log prima dell'eliminazione definitiva
            Log::info('Eliminazione definitiva richiesta', [
                'inquiry_id' => $id,
                'name' => $inquiry->full_name,
                'email' => $inquiry->email,
                'villa' => $inquiry->villa_name,
                'deleted_at' => $inquiry->deleted_at
            ]);
            
            $inquiry->forceDelete();
            
            return response()->json([
                'success' => true,
                'message' => 'Richiesta eliminata definitivamente!'
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore force delete richiesta: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nell\'eliminazione definitiva: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Svuota tutto il cestino delle richieste
     */
    public function emptyTrash()
    {
        try {
            $deletedInquiries = VillaInquiry::onlyTrashed()->get();
            $count = $deletedInquiries->count();
            
            foreach ($deletedInquiries as $inquiry) {
                $inquiry->forceDelete();
            }
            
            Log::info('Cestino richieste svuotato', [
                'elementi_eliminati' => $count
            ]);
            
            return response()->json([
                'success' => true,
                'message' => "Cestino svuotato! {$count} richieste eliminate definitivamente."
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore svuotamento cestino: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nello svuotamento del cestino: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Ottieni richieste nel cestino
    */
    public function getTrash(Request $request)
    {
        try {
            $trashed = VillaInquiry::onlyTrashed()
                ->orderBy('deleted_at', 'desc')
                ->paginate($request->get('per_page', 15));
            
            return response()->json([
                'success' => true,
                'data' => $trashed
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore recupero cestino: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel recupero del cestino'
            ], 500);
        }
    }
}