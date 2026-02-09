<?php

namespace App\Http\Controllers;

use App\Mail\VillaInquiryMail;
use App\Mail\VillaInquiryConfirmationMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    /**
     * Mappa villette => configurazioni
     */
    private $villas = [
        'negroamaro' => [
            'name' => 'Negroamaro',
            'email_subject_it' => 'Richiesta informazioni Villetta Negroamaro',
            'email_subject_en' => 'Negroamaro Villa Information Request',
            'email_subject_fr' => 'Demande d\'informations Villa Negroamaro',
            'email_subject_de' => 'Anfrage zur Villa Negroamaro',
            'color' => '#8eb6b6'
        ],
        'malvasia' => [
            'name' => 'Malvasia',
            'email_subject_it' => 'Richiesta informazioni Villetta Malvasia',
            'email_subject_en' => 'Malvasia Villa Information Request',
            'email_subject_fr' => 'Demande d\'informations Villa Malvasia',
            'email_subject_de' => 'Anfrage zur Villa Malvasia',
            'color' => '#b68eb6'
        ],
        'primitivo' => [
            'name' => 'Primitivo',
            'email_subject_it' => 'Richiesta informazioni Villetta Primitivo',
            'email_subject_en' => 'Primitivo Villa Information Request',
            'email_subject_fr' => 'Demande d\'informations Villa Primitivo',
            'email_subject_de' => 'Anfrage zur Villa Primitivo',
            'color' => '#b68e8e'
        ],
        'minutolo' => [
            'name' => 'Minutolo',
            'email_subject_it' => 'Richiesta informazioni Villetta Minutolo',
            'email_subject_en' => 'Minutolo Villa Information Request',
            'email_subject_fr' => 'Demande d\'informations Villa Minutolo',
            'email_subject_de' => 'Anfrage zur Villa Minutolo',
            'color' => '#8eb68e'
        ],
        // Aggiungi altre villette qui
    ];

    /**
     * Invia email per richiesta informazioni villetta
     */
    public function sendVillaInquiry(Request $request, $villaSlug = null)
    {
        // Determina la villetta dalla route o dal body della richiesta
        if (!$villaSlug) {
            $villaSlug = $request->input('villa_type', 'negroamaro');
        }

        // Normalizza lo slug (rimuovi spazi, minuscolo)
        $villaSlug = strtolower(trim($villaSlug));

        // Verifica se la villetta esiste nella mappa
        if (!isset($this->villas[$villaSlug])) {
            Log::warning('Tentativo di invio per villetta non configurata: ' . $villaSlug);
            $villaSlug = 'negroamaro'; // Fallback
        }

        $villaConfig = $this->villas[$villaSlug];

        // Log della richiesta
        Log::info("Ricevuta richiesta per Villetta {$villaConfig['name']} (slug: {$villaSlug})", $request->all());

        // Validazione
        $validator = Validator::make($request->all(), [
            'nome' => 'required|string|max:100',
            'cognome' => 'required|string|max:100',
            'email' => 'required|email|max:150',
            'telefono' => 'nullable|string|max:20',
            'data_inizio' => 'nullable|date',
            'data_fine' => 'nullable|date|after_or_equal:data_inizio',
            'numero_ospiti' => 'nullable|string|max:10',
            'messaggio' => 'required|string|min:10|max:2000',
            'newsletter' => 'nullable|boolean',
            'lingua' => 'required|string|in:it,en,fr,de',
            'subject' => 'nullable|string|max:200',
            'villa_type' => 'nullable|string' // Campo opzionale per override
        ], [
            'nome.required' => 'Il nome è obbligatorio',
            'cognome.required' => 'Il cognome è obbligatorio',
            'email.required' => 'L\'email è obbligatoria',
            'email.email' => 'Inserisci un indirizzo email valido',
            'messaggio.required' => 'Il messaggio è obbligatorio',
            'messaggio.min' => 'Il messaggio deve contenere almeno 10 caratteri',
            'data_fine.after_or_equal' => 'La data di check-out deve essere successiva o uguale al check-in',
            'lingua.in' => 'Lingua non supportata'
        ]);

        if ($validator->fails()) {
            Log::warning('Validazione fallita:', $validator->errors()->toArray());
            return response()->json([
                'success' => false,
                'message' => 'Errore di validazione',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $validated = $validator->validated();
            
            // Se c'è un override nel form, usa quello
            if (!empty($validated['villa_type']) && isset($this->villas[strtolower($validated['villa_type'])])) {
                $villaSlug = strtolower($validated['villa_type']);
                $villaConfig = $this->villas[$villaSlug];
            }
            
            // Traduzioni per le etichette
            $labels = $this->getLabels($validated['lingua']);
            
            // Formatta le date se presenti
            $formattedDates = $this->formatDates($validated, $labels);
            
            // Ottieni il soggetto tradotto per questa villetta
            $subjectKey = 'email_subject_' . $validated['lingua'];
            $subject = $villaConfig[$subjectKey] ?? $villaConfig['email_subject_it'];
            
            // Prepara i dati per l'email
            $emailData = [
                'villa_slug' => $villaSlug,
                'villa_name' => $villaConfig['name'],
                'villa_color' => $villaConfig['color'],
                'nome_completo' => $validated['nome'] . ' ' . $validated['cognome'],
                'email' => $validated['email'],
                'telefono' => $validated['telefono'] ?? $labels['not_provided'],
                'periodo' => $formattedDates,
                'numero_ospiti' => $validated['numero_ospiti'] ?? $labels['not_specified'],
                'messaggio' => nl2br(e($validated['messaggio'])),
                'newsletter' => isset($validated['newsletter']) && $validated['newsletter'] 
                    ? $labels['yes'] 
                    : $labels['no'],
                'lingua' => strtoupper($validated['lingua']),
                'data_invio' => now()->format('d/m/Y H:i'),
                'subject' => $subject,
                'labels' => $labels
            ];

            // Invia email al resort
            Mail::to('info@metheresort.it')
                ->send(new VillaInquiryMail($emailData));

            // Invia conferma al cliente
            Mail::to($validated['email'])
                ->send(new VillaInquiryConfirmationMail($emailData));

            Log::info("Email inviata con successo per Villetta {$villaConfig['name']} a: " . $validated['email']);

            return response()->json([
                'success' => true,
                'message' => $labels['success_message']
            ]);

        } catch (\Exception $e) {
            Log::error('Errore nell\'invio dell\'email: ' . $e->getMessage());
            Log::error($e->getTraceAsString());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore interno del server. Si prega di riprovare più tardi.'
            ], 500);
        }
    }

    /**
     * Restituisce le etichette tradotte in base alla lingua
     */
    private function getLabels($lang)
    {
        $labels = [
            'it' => [
                'not_provided' => 'Non fornito',
                'not_specified' => 'Non specificato',
                'yes' => 'Sì',
                'no' => 'No',
                'success_message' => 'Grazie! La tua richiesta è stata inviata. Ti risponderemo al più presto.',
                'period_from' => 'Dal',
                'period_to' => 'al',
                'guests' => 'Ospiti',
                'phone' => 'Telefono',
                'message' => 'Messaggio',
                'language' => 'Lingua',
                'newsletter_sub' => 'Iscrizione newsletter',
                'sent_on' => 'Inviato il',
                'villa' => 'Villetta',
                'confirmation_subject_it' => 'Conferma richiesta informazioni',
                'reply_instructions' => 'Clicca qui per rispondere al cliente'
            ],
            'en' => [
                'not_provided' => 'Not provided',
                'not_specified' => 'Not specified',
                'yes' => 'Yes',
                'no' => 'No',
                'success_message' => 'Thank you! Your request has been sent. We will respond as soon as possible.',
                'period_from' => 'From',
                'period_to' => 'to',
                'guests' => 'Guests',
                'phone' => 'Phone',
                'message' => 'Message',
                'language' => 'Language',
                'newsletter_sub' => 'Newsletter subscription',
                'sent_on' => 'Sent on',
                'villa' => 'Villa',
                'confirmation_subject_it' => 'Confirmation - Information Request',
                'reply_instructions' => 'Click here to reply to the client'
            ],
            'fr' => [
                'not_provided' => 'Non fourni',
                'not_specified' => 'Non spécifié',
                'yes' => 'Oui',
                'no' => 'Non',
                'success_message' => 'Merci ! Votre demande a été envoyée. Nous vous répondrons dans les plus brefs délais.',
                'period_from' => 'Du',
                'period_to' => 'au',
                'guests' => 'Invités',
                'phone' => 'Téléphone',
                'message' => 'Message',
                'language' => 'Langue',
                'newsletter_sub' => 'Abonnement newsletter',
                'sent_on' => 'Envoyé le',
                'villa' => 'Villa',
                'confirmation_subject_it' => 'Confirmation - Demande d\'informations',
                'reply_instructions' => 'Cliquez ici pour répondre au client'
            ],
            'de' => [
                'not_provided' => 'Nicht angegeben',
                'not_specified' => 'Nicht angegeben',
                'yes' => 'Ja',
                'no' => 'Nein',
                'success_message' => 'Vielen Dank! Ihre Anfrage wurde gesendet. Wir werden uns so schnell wie möglich bei Ihnen melden.',
                'period_from' => 'Von',
                'period_to' => 'bis',
                'guests' => 'Gäste',
                'phone' => 'Telefon',
                'message' => 'Nachricht',
                'language' => 'Sprache',
                'newsletter_sub' => 'Newsletter-Anmeldung',
                'sent_on' => 'Gesendet am',
                'villa' => 'Villa',
                'confirmation_subject_it' => 'Bestätigung - Informationsanfrage',
                'reply_instructions' => 'Klicken Sie hier, um dem Kunden zu antworten'
            ]
        ];

        return $labels[$lang] ?? $labels['it'];
    }

    /**
     * Formatta le date per l'email
     */
    private function formatDates($data, $labels)
    {
        if (empty($data['data_inizio']) && empty($data['data_fine'])) {
            return $labels['not_specified'];
        }

        $format = 'd/m/Y';
        
        if (!empty($data['data_inizio'])) {
            $inizio = \Carbon\Carbon::parse($data['data_inizio'])->format($format);
        }
        
        if (!empty($data['data_fine'])) {
            $fine = \Carbon\Carbon::parse($data['data_fine'])->format($format);
        }

        if (!empty($inizio) && !empty($fine)) {
            return "{$labels['period_from']} {$inizio} {$labels['period_to']} {$fine}";
        } elseif (!empty($inizio)) {
            return "{$labels['period_from']} {$inizio}";
        } else {
            return "{$labels['period_to']} {$fine}";
        }
    }

    /**
     * Restituisce la lista delle villette disponibili (per API se necessario)
     */
    public function getAvailableVillas()
    {
        return response()->json([
            'success' => true,
            'villas' => array_keys($this->villas)
        ]);
    }
}