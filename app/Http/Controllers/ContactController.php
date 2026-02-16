<?php

namespace App\Http\Controllers;

use App\Models\ContactInquiry;
use App\Mail\ContactConfirmation;
use App\Mail\ContactNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;

class ContactController extends Controller
{
    // Configurazioni contatti
    private $contactConfig = [
        'admin_email' => 'metheresort@gmail.com',
        'notification_email' => 'metheresort@gmail.com',
        'reply_to' => 'metheresort@gmail.com'
    ];

    // Messaggi di errore e successo tradotti
    private $messages = [
        'it' => [
            'rate_limit' => 'Troppe richieste. Attendi 5 minuti prima di inviare una nuova richiesta.',
            'success_confirmation_sent' => 'Richiesta inviata con successo! Ti abbiamo inviato una email di conferma.',
            'success_notification_sent' => 'Richiesta ricevuta! Ti contatteremo presto.',
            'success_general' => 'Richiesta ricevuta! A causa di un problema tecnico temporaneo, non abbiamo potuto inviare la conferma email. Ti contatteremo comunque al più presto.',
            'error_validation' => 'Errore di validazione',
            'error_internal' => 'Si è verificato un errore interno. Riprova più tardi.',
            'error_processing' => 'Errore durante l\'elaborazione della richiesta',
            'status_updated' => 'Status aggiornato con successo',
            'inquiry_deleted' => 'Richiesta eliminata con successo',
            'inquiry_not_found' => 'Richiesta non trovata',
            'export_success' => 'Esportazione completata con successo',
            'department_required' => 'Il dipartimento è obbligatorio',
            'status_required' => 'Lo status è obbligatorio',
            'invalid_status' => 'Status non valido',
            'validation_errors' => [
                'nome.required' => 'Il nome è obbligatorio',
                'cognome.required' => 'Il cognome è obbligatorio',
                'email.required' => 'L\'email è obbligatoria',
                'email.email' => 'Inserisci un\'email valida',
                'subject.required' => 'L\'oggetto è obbligatorio',
                'messaggio.required' => 'Il messaggio è obbligatorio',
                'messaggio.min' => 'Il messaggio deve contenere almeno 10 caratteri',
                'privacy.accepted' => 'Devi accettare la privacy policy'
            ]
        ],
        'en' => [
            'rate_limit' => 'Too many requests. Please wait 5 minutes before sending a new request.',
            'success_confirmation_sent' => 'Request sent successfully! We have sent you a confirmation email.',
            'success_notification_sent' => 'Request received! We will contact you soon.',
            'success_general' => 'Request received! Due to a temporary technical issue, we could not send the confirmation email. We will contact you as soon as possible.',
            'error_validation' => 'Validation error',
            'error_internal' => 'An internal error occurred. Please try again later.',
            'error_processing' => 'Error processing request',
            'status_updated' => 'Status updated successfully',
            'inquiry_deleted' => 'Request deleted successfully',
            'inquiry_not_found' => 'Request not found',
            'export_success' => 'Export completed successfully',
            'department_required' => 'Department is required',
            'status_required' => 'Status is required',
            'invalid_status' => 'Invalid status',
            'validation_errors' => [
                'nome.required' => 'First name is required',
                'cognome.required' => 'Last name is required',
                'email.required' => 'Email is required',
                'email.email' => 'Please enter a valid email',
                'subject.required' => 'Subject is required',
                'messaggio.required' => 'Message is required',
                'messaggio.min' => 'Message must be at least 10 characters',
                'privacy.accepted' => 'You must accept the privacy policy'
            ]
        ],
        'fr' => [
            'rate_limit' => 'Trop de demandes. Veuillez attendre 5 minutes avant d\'envoyer une nouvelle demande.',
            'success_confirmation_sent' => 'Demande envoyée avec succès ! Nous vous avons envoyé un email de confirmation.',
            'success_notification_sent' => 'Demande reçue ! Nous vous contacterons bientôt.',
            'success_general' => 'Demande reçue ! En raison d\'un problème technique temporaire, nous n\'avons pas pu envoyer l\'email de confirmation. Nous vous contacterons dès que possible.',
            'error_validation' => 'Erreur de validation',
            'error_internal' => 'Une erreur interne s\'est produite. Veuillez réessayer plus tard.',
            'error_processing' => 'Erreur lors du traitement de la demande',
            'status_updated' => 'Statut mis à jour avec succès',
            'inquiry_deleted' => 'Demande supprimée avec succès',
            'inquiry_not_found' => 'Demande non trouvée',
            'export_success' => 'Exportation réussie',
            'department_required' => 'Le département est obligatoire',
            'status_required' => 'Le statut est obligatoire',
            'invalid_status' => 'Statut invalide',
            'validation_errors' => [
                'nome.required' => 'Le prénom est obligatoire',
                'cognome.required' => 'Le nom est obligatoire',
                'email.required' => 'L\'email est obligatoire',
                'email.email' => 'Veuillez entrer un email valide',
                'subject.required' => 'L\'objet est obligatoire',
                'messaggio.required' => 'Le message est obligatoire',
                'messaggio.min' => 'Le message doit contenir au moins 10 caractères',
                'privacy.accepted' => 'Vous devez accepter la politique de confidentialité'
            ]
        ],
        'de' => [
            'rate_limit' => 'Zu viele Anfragen. Bitte warten Sie 5 Minuten, bevor Sie eine neue Anfrage senden.',
            'success_confirmation_sent' => 'Anfrage erfolgreich gesendet! Wir haben Ihnen eine Bestätigungs-E-Mail geschickt.',
            'success_notification_sent' => 'Anfrage erhalten! Wir werden Sie bald kontaktieren.',
            'success_general' => 'Anfrage erhalten! Aufgrund eines vorübergehenden technischen Problems konnten wir die Bestätigungs-E-Mail nicht senden. Wir werden Sie so schnell wie möglich kontaktieren.',
            'error_validation' => 'Validierungsfehler',
            'error_internal' => 'Ein interner Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.',
            'error_processing' => 'Fehler bei der Verarbeitung der Anfrage',
            'status_updated' => 'Status erfolgreich aktualisiert',
            'inquiry_deleted' => 'Anfrage erfolgreich gelöscht',
            'inquiry_not_found' => 'Anfrage nicht gefunden',
            'export_success' => 'Export erfolgreich abgeschlossen',
            'department_required' => 'Abteilung ist erforderlich',
            'status_required' => 'Status ist erforderlich',
            'invalid_status' => 'Ungültiger Status',
            'validation_errors' => [
                'nome.required' => 'Vorname ist erforderlich',
                'cognome.required' => 'Nachname ist erforderlich',
                'email.required' => 'E-Mail ist erforderlich',
                'email.email' => 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
                'subject.required' => 'Betreff ist erforderlich',
                'messaggio.required' => 'Nachricht ist erforderlich',
                'messaggio.min' => 'Die Nachricht muss mindestens 10 Zeichen lang sein',
                'privacy.accepted' => 'Sie müssen die Datenschutzerklärung akzeptieren'
            ]
        ]
    ];

    // Ottieni messaggi tradotti in base alla lingua
    private function getMessages($locale = 'it')
    {
        return $this->messages[$locale] ?? $this->messages['it'];
    }

    // Ottieni un messaggio specifico tradotto
    private function getMessage($key, $locale = 'it', $default = null)
    {
        $messages = $this->getMessages($locale);
        return $messages[$key] ?? $messages[$default] ?? $this->messages['it'][$key] ?? $default ?? $key;
    }

    // Invia richiesta contatto
    public function sendContact(Request $request)
    {
        // Determina lingua
        $locale = $request->input('lingua', 'it');
        $messages = $this->getMessages($locale);

        // Rate limiting
        $ip = $request->ip();
        $rateLimitKey = 'contact_inquiry_' . $ip;
        
        if (Cache::has($rateLimitKey)) {
            return response()->json([
                'success' => false,
                'message' => $messages['rate_limit']
            ], 429);
        }

        Cache::put($rateLimitKey, true, now()->addMinutes(5));

        Log::info('INIZIO RICHIESTA CONTATTO', [
            'email' => $request->input('email'),
            'ip' => $ip,
            'locale' => $locale,
            'url' => $request->fullUrl(),
            'method' => $request->method()
        ]);

        // Sanitizzazione del messaggio
        $cleanMessage = strip_tags($request->messaggio ?? $request->message ?? '');
        $cleanMessage = htmlspecialchars($cleanMessage, ENT_QUOTES, 'UTF-8');

        // Validazione con messaggi tradotti
        $validationMessages = array_merge(
            $this->messages['it']['validation_errors'],
            $this->messages[$locale]['validation_errors'] ?? []
        );

        $validator = Validator::make($request->all(), [
            'nome' => 'required_without:name|string|max:100',
            'name' => 'required_without:nome|string|max:100',
            'cognome' => 'required_without:surname|string|max:100',
            'surname' => 'required_without:cognome|string|max:100',
            'email' => 'required|email|max:150',
            'telefono' => 'nullable|string|max:20',
            'phone' => 'nullable|string|max:20',
            'subject' => 'required|string|max:200',
            'oggetto' => 'required_without:subject|string|max:200',
            'dipartimento' => 'nullable|string|in:' . implode(',', array_keys(ContactInquiry::getDepartments())),
            'department' => 'nullable|string|in:' . implode(',', array_keys(ContactInquiry::getDepartments())),
            'messaggio' => 'required_without:message|string|min:10|max:3000',
            'message' => 'required_without:messaggio|string|min:10|max:3000',
            'privacy' => 'required|accepted'
        ], $validationMessages);

        if ($validator->fails()) {
            $firstError = $validator->errors()->first();
            Log::warning('Validazione contatto fallita', ['error' => $firstError, 'locale' => $locale]);
            
            return response()->json([
                'success' => false,
                'message' => $firstError,
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Prepara i dati per il salvataggio
            $nome = $request->nome ?? $request->name;
            $cognome = $request->cognome ?? $request->surname;
            $telefono = $request->telefono ?? $request->phone;
            $oggetto = $request->subject ?? $request->oggetto;
            $messaggio = $request->messaggio ?? $request->message;
            $dipartimento = $request->dipartimento ?? $request->department ?? 'info';

            // Salva nel database
            $inquiryData = [
                'name' => $nome,
                'surname' => $cognome,
                'email' => $request->email,
                'phone' => $telefono,
                'subject' => strip_tags($oggetto),
                'message' => strip_tags($messaggio),
                'department' => $dipartimento,
                'privacy_accepted' => (bool) $request->privacy,
                'language' => $locale,
                'status' => 'new',
                'source_ip' => $ip,
                'user_agent' => $request->userAgent(),
                'metadata' => [
                    'form_subject' => $oggetto,
                    'locale' => $locale,
                    'referrer' => $request->headers->get('referer'),
                    'browser' => $this->getBrowserInfo($request->userAgent()),
                    'raw_data_received' => $request->except(['messaggio', 'message', 'privacy'])
                ]
            ];
            
            $inquiry = ContactInquiry::create($inquiryData);

            Log::info('Contact inquiry salvato nel DB', [
                'id' => $inquiry->id,
                'email' => $request->email,
                'department' => $dipartimento,
                'locale' => $locale
            ]);

            // Variabili per tracciare stato invio email
            $emailStatus = [
                'confirmation_sent' => false,
                'confirmation_error' => null,
                'notification_sent' => false,
                'notification_error' => null
            ];

            // 1. Invia email di conferma all'utente con lingua personalizzata
            try {
                $confirmationMail = new ContactConfirmation($inquiry, $locale);
                
                $result = $this->sendEmailSafely($request->email, $confirmationMail, 'conferma contatto');
                
                if ($result['success']) {
                    $emailStatus['confirmation_sent'] = true;
                    Log::info('Email conferma contatto inviata', [
                        'to' => $request->email,
                        'inquiry_id' => $inquiry->id,
                        'locale' => $locale
                    ]);
                } else {
                    $emailStatus['confirmation_error'] = $result['error'];
                }
                
            } catch (\Exception $e) {
                $emailStatus['confirmation_error'] = $e->getMessage();
                Log::error('Errore invio email conferma contatto', [
                    'error' => $e->getMessage(),
                    'to' => $request->email,
                    'inquiry_id' => $inquiry->id,
                    'locale' => $locale
                ]);
            }

            // 2. Invia email di notifica all'amministratore
            try {
                $notificationMail = new ContactNotification($inquiry, 'it'); // Admin sempre in italiano
                
                $result = $this->sendEmailSafely($this->contactConfig['admin_email'], $notificationMail, 'notifica contatto');
                
                if ($result['success']) {
                    $emailStatus['notification_sent'] = true;
                    Log::info('Email notifica contatto inviata', [
                        'to' => $this->contactConfig['admin_email'],
                        'inquiry_id' => $inquiry->id
                    ]);
                } else {
                    $emailStatus['notification_error'] = $result['error'];
                }
                
            } catch (\Exception $e) {
                $emailStatus['notification_error'] = $e->getMessage();
                Log::error('Errore invio email notifica contatto', [
                    'error' => $e->getMessage(),
                    'to' => $this->contactConfig['admin_email'],
                    'inquiry_id' => $inquiry->id
                ]);
            }

            // Determina messaggio di risposta in base alla lingua
            $message = $this->getResponseMessage($emailStatus, $locale);

            return response()->json([
                'success' => true,
                'message' => $message,
                'inquiry_id' => $inquiry->id,
                'email_status' => $emailStatus
            ], 200);
            
        } catch (\Exception $e) {
            Log::error('Errore generale sendContact', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'email' => $request->input('email'),
                'locale' => $locale
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $messages['error_internal'],
                'support_id' => 'ERR-CONTACT-' . time()
            ], 500);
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

    // Helper per determinare il messaggio di risposta tradotto
    private function getResponseMessage($emailStatus, $locale = 'it')
    {
        $messages = $this->getMessages($locale);
        
        if ($emailStatus['confirmation_sent']) {
            return $messages['success_confirmation_sent'];
        } elseif ($emailStatus['notification_sent']) {
            return $messages['success_notification_sent'];
        } else {
            return $messages['success_general'];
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

    // API per ottenere dipartimenti disponibili
    public function getDepartments(Request $request)
    {
        $locale = $request->input('lang', 'it');
        
        return response()->json([
            'success' => true,
            'data' => ContactInquiry::getDepartments($locale)
        ]);
    }

    // API per ottenere richieste contatto (admin) - Messaggi sempre in italiano per admin
    public function getInquiries(Request $request)
    {
        try {
            $query = ContactInquiry::query();
            
            // Applica filtri
            if ($request->filled('search')) {
                $search = $request->search;
                $query->where(function($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                    ->orWhere('surname', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('subject', 'like', "%{$search}%");
                });
            }
            
            if ($request->filled('status')) {
                $query->where('status', $request->status);
            }
            
            if ($request->filled('department')) {
                $query->where('department', $request->department);
            }
            
            if ($request->filled('date_from')) {
                $query->whereDate('created_at', '>=', $request->date_from);
            }
            
            if ($request->filled('date_to')) {
                $query->whereDate('created_at', '<=', $request->date_to);
            }
            
            // Ordina e paginate
            $inquiries = $query->latest()->paginate($request->get('per_page', 15));
            
            // Aggiungi dipartimenti formattati
            $departments = ContactInquiry::getDepartments('it');
            $inquiries->getCollection()->transform(function ($inquiry) use ($departments) {
                $inquiry->department_label = $departments[$inquiry->department] ?? $inquiry->department;
                return $inquiry;
            });
            
            return response()->json([
                'success' => true,
                'data' => $inquiries,
                'stats' => [
                    'total' => ContactInquiry::count(),
                    'new' => ContactInquiry::new()->count(),
                    'read' => ContactInquiry::read()->count(),
                    'replied' => ContactInquiry::replied()->count(),
                    'archived' => ContactInquiry::where('status', 'archived')->count(),
                    'trashed' => ContactInquiry::onlyTrashed()->count()
                ]
            ]);
        } catch (\Exception $e) {
            Log::error('Errore nel recupero richieste contatto', [
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('error_processing', 'it')
            ], 500);
        }
    }

    // Mostra singola richiesta
    public function showInquiry($id)
    {
        try {
            $inquiry = ContactInquiry::withTrashed()->findOrFail($id);
            
            if ($inquiry->status === 'new') {
                $inquiry->update(['status' => 'read']);
            }
            
            return response()->json([
                'success' => true,
                'data' => $inquiry
            ]);
        } catch (\Exception $e) {
            Log::error('Errore nel recupero richiesta contatto', [
                'id' => $id,
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('inquiry_not_found', 'it')
            ], 404);
        }
    }

    // Aggiorna status richiesta
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:new,read,replied,archived'
        ], [
            'status.required' => $this->getMessage('status_required', 'it'),
            'status.in' => $this->getMessage('invalid_status', 'it')
        ]);
        
        try {
            $inquiry = ContactInquiry::findOrFail($id);
            $inquiry->update(['status' => $request->status]);
            
            return response()->json([
                'success' => true,
                'message' => $this->getMessage('status_updated', 'it'),
                'data' => $inquiry
            ]);
        } catch (\Exception $e) {
            Log::error('Errore aggiornamento status', [
                'id' => $id,
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('inquiry_not_found', 'it')
            ], 404);
        }
    }

    // Elimina richiesta
    public function deleteInquiry($id)
    {
        try {
            $inquiry = ContactInquiry::findOrFail($id);
            $inquiry->delete();
            
            return response()->json([
                'success' => true,
                'message' => $this->getMessage('inquiry_deleted', 'it')
            ]);
        } catch (\Exception $e) {
            Log::error('Errore eliminazione richiesta', [
                'id' => $id,
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('inquiry_not_found', 'it')
            ], 404);
        }
    }

    // Esporta richieste
    public function exportInquiries(Request $request)
    {
        try {
            $inquiries = ContactInquiry::when($request->filled('status'), function ($query) use ($request) {
                    return $query->where('status', $request->status);
                })
                ->when($request->filled('department'), function ($query) use ($request) {
                    return $query->where('department', $request->department);
                })
                ->when($request->filled('date_from'), function ($query) use ($request) {
                    return $query->whereDate('created_at', '>=', $request->date_from);
                })
                ->when($request->filled('date_to'), function ($query) use ($request) {
                    return $query->whereDate('created_at', '<=', $request->date_to);
                })
                ->get();
            
            $filename = 'richieste-contatto-' . now()->format('Y-m-d') . '.csv';
            
            $headers = [
                'Content-Type' => 'text/csv',
                'Content-Disposition' => 'attachment; filename="' . $filename . '"',
            ];
            
            $callback = function () use ($inquiries) {
                $file = fopen('php://output', 'w');
                
                fputcsv($file, [
                    'ID',
                    'Data',
                    'Dipartimento',
                    'Nome',
                    'Cognome',
                    'Email',
                    'Telefono',
                    'Oggetto',
                    'Messaggio',
                    'Status',
                    'Lingua',
                    'IP'
                ]);
                
                $departments = ContactInquiry::getDepartments('it');
                
                foreach ($inquiries as $inquiry) {
                    fputcsv($file, [
                        $inquiry->id,
                        $inquiry->created_at->format('d/m/Y H:i'),
                        $departments[$inquiry->department] ?? $inquiry->department,
                        $inquiry->name,
                        $inquiry->surname,
                        $inquiry->email,
                        $inquiry->phone ?? '',
                        $inquiry->subject,
                        substr(strip_tags($inquiry->message), 0, 200) . (strlen($inquiry->message) > 200 ? '...' : ''),
                        $this->getStatusLabel($inquiry->status, 'it'),
                        strtoupper($inquiry->language ?? 'IT'),
                        $inquiry->source_ip ?? 'N/D'
                    ]);
                }
                
                fclose($file);
            };
            
            return response()->stream($callback, 200, $headers);
            
        } catch (\Exception $e) {
            Log::error('Errore esportazione richieste', [
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('error_processing', 'it')
            ], 500);
        }
    }


    // Aggiungi questo metodo per ottenere le richieste nel cestino
    public function getTrash(Request $request)
    {
        try {
            $inquiries = ContactInquiry::onlyTrashed()
                ->latest('deleted_at')
                ->when($request->filled('search'), function ($query) use ($request) {
                    return $query->search($request->search);
                })
                ->paginate($request->get('per_page', 15));
            
            return response()->json([
                'success' => true,
                'data' => $inquiries
            ]);
        } catch (\Exception $e) {
            Log::error('Errore nel recupero cestino contatti', [
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('error_processing', 'it')
            ], 500);
        }
    }

    // Aggiungi questo metodo per ripristinare una richiesta dal cestino
    public function restoreInquiry($id)
    {
        try {
            $inquiry = ContactInquiry::withTrashed()->findOrFail($id);
            $inquiry->restore();
            
            return response()->json([
                'success' => true,
                'message' => 'Richiesta ripristinata con successo'
            ]);
        } catch (\Exception $e) {
            Log::error('Errore ripristino richiesta', [
                'id' => $id,
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('inquiry_not_found', 'it')
            ], 404);
        }
    }

    // Aggiungi questo metodo per eliminare definitivamente una richiesta
    public function forceDeleteInquiry($id)
    {
        try {
            $inquiry = ContactInquiry::withTrashed()->findOrFail($id);
            $inquiry->forceDelete();
            
            return response()->json([
                'success' => true,
                'message' => 'Richiesta eliminata definitivamente'
            ]);
        } catch (\Exception $e) {
            Log::error('Errore eliminazione definitiva richiesta', [
                'id' => $id,
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('inquiry_not_found', 'it')
            ], 404);
        }
    }

    // Aggiungi questo metodo per svuotare il cestino
    public function emptyTrash(Request $request)
    {
        try {
            $daysOld = $request->get('days_old', 30);
            $cutoffDate = now()->subDays($daysOld);
            
            // Elimina definitivamente le richieste più vecchie di X giorni
            $deletedCount = ContactInquiry::onlyTrashed()
                ->where('deleted_at', '<=', $cutoffDate)
                ->forceDelete();
            
            return response()->json([
                'success' => true,
                'message' => "Cestino svuotato! {$deletedCount} richieste eliminate definitivamente.",
                'deleted_count' => $deletedCount
            ]);
        } catch (\Exception $e) {
            Log::error('Errore svuotamento cestino', [
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('error_processing', 'it')
            ], 500);
        }
    }

    // Aggiungi/modifica questo metodo per ottenere statistiche combinate
    public function getStats()
    {
        try {
            return response()->json([
                'success' => true,
                'stats' => [
                    'total' => ContactInquiry::count(),
                    'new' => ContactInquiry::new()->count(),
                    'read' => ContactInquiry::read()->count(),
                    'replied' => ContactInquiry::replied()->count(),
                    'archived' => ContactInquiry::where('status', 'archived')->count(),
                    'trashed' => ContactInquiry::onlyTrashed()->count(),
                    'by_department' => ContactInquiry::selectRaw('department, COUNT(*) as count')
                        ->groupBy('department')
                        ->get()
                ]
            ]);
        } catch (\Exception $e) {
            Log::error('Errore nel recupero statistiche contatti', [
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => $this->getMessage('error_processing', 'it')
            ], 500);
        }
    }

    // Helper per ottenere label status tradotta
    private function getStatusLabel($status, $locale = 'it')
    {
        $labels = [
            'it' => [
                'new' => 'Nuovo',
                'read' => 'Letto',
                'replied' => 'Risposto',
                'archived' => 'Archiviato'
            ],
            'en' => [
                'new' => 'New',
                'read' => 'Read',
                'replied' => 'Replied',
                'archived' => 'Archived'
            ],
            'fr' => [
                'new' => 'Nouveau',
                'read' => 'Lu',
                'replied' => 'Répondu',
                'archived' => 'Archivé'
            ],
            'de' => [
                'new' => 'Neu',
                'read' => 'Gelesen',
                'replied' => 'Beantwortet',
                'archived' => 'Archiviert'
            ]
        ];
        
        return $labels[$locale][$status] ?? $labels['it'][$status] ?? $status;
    }
}