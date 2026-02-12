<?php

namespace App\Mail;

use App\Models\ContactInquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public $inquiry;
    public $departmentName;
    public $fullName;
    public $locale;

    /**
     * Create a new message instance.
     */
    public function __construct(ContactInquiry $inquiry, $locale = 'it')
    {
        $this->inquiry = $inquiry;
        $this->locale = $locale;
        
        // Ottieni nome dipartimento tradotto
        $departments = ContactInquiry::getDepartments($locale);
        $this->departmentName = $departments[$inquiry->department] ?? $inquiry->department;
        
        // Nome completo
        $this->fullName = $inquiry->name . ' ' . $inquiry->surname;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        // Soggetto tradotto in base alla lingua
        $subject = match($this->locale) {
            'en' => 'We received your request - Methe Resort',
            'fr' => 'Nous avons reçu votre demande - Methe Resort',
            'de' => 'Wir haben Ihre Anfrage erhalten - Methe Resort',
            default => 'Abbiamo ricevuto la tua richiesta - Methe Resort',
        };
        
        return $this->subject($subject)
                    ->view('emails.contact-confirmation')
                    ->with([
                        'locale' => $this->locale,
                        'translations' => $this->getTranslations()
                    ]);
    }
    
    /**
     * Ottieni le traduzioni per il template
     */
    private function getTranslations()
    {
        $translations = [
            'it' => [
                'logo_subtitle' => 'Conferma richiesta ricevuta',
                'greeting' => 'Ciao',
                'intro_text' => 'Ti ringraziamo per aver contattato il',
                'intro_text_2' => 'Abbiamo ricevuto la tua richiesta e ti risponderemo nel più breve tempo possibile.',
                'confirmation_title' => 'Riepilogo della tua richiesta',
                'request_number' => 'Numero richiesta',
                'date_sent' => 'Data invio',
                'department' => 'Dipartimento',
                'subject' => 'Oggetto',
                'your_message' => 'Il tuo messaggio',
                'process_title' => 'Cosa succede ora?',
                'process_text' => 'Il nostro team esaminerà la tua richiesta e ti contatterà entro',
                'process_time' => '24-48 ore',
                'process_work' => 'lavorative',
                'process_list_1' => 'Riceverai una risposta personalizzata dal dipartimento',
                'process_list_2' => 'Potremmo chiederti informazioni aggiuntive per gestire al meglio la tua richiesta',
                'process_list_3' => 'Per richieste urgenti, ti invitiamo a contattarci telefonicamente',
                'contact_title' => 'Hai bisogno di assistenza immediata?',
                'phone' => 'Telefono',
                'email' => 'Email',
                'address' => 'Indirizzo',
                'office_hours' => 'Orari ufficio',
                'office_hours_value' => 'Lun-Sab: 9:00-19:00',
                'assurance_text' => 'La tua richiesta è stata ricevuta correttamente e verrà gestita con la massima priorità.',
                'footer_address' => 'Strada Provinciale 55, 73048 Nardò (LE)',
                'footer_vat' => 'P.IVA 12345678901',
                'footer_website' => 'Sito Web',
                'footer_villas' => 'Le Nostre Villette',
                'footer_services' => 'Servizi',
                'footer_privacy' => 'Privacy Policy',
                'footer_copyright' => 'Tutti i diritti riservati.',
                'footer_auto_message' => 'Questo messaggio è stato inviato in risposta alla tua richiesta di contatto.',
            ],
            'en' => [
                'logo_subtitle' => 'Request Confirmation',
                'greeting' => 'Hello',
                'intro_text' => 'Thank you for contacting',
                'intro_text_2' => 'We have received your request and will reply as soon as possible.',
                'confirmation_title' => 'Summary of your request',
                'request_number' => 'Request number',
                'date_sent' => 'Date sent',
                'department' => 'Department',
                'subject' => 'Subject',
                'your_message' => 'Your message',
                'process_title' => 'What happens now?',
                'process_text' => 'Our team will review your request and contact you within',
                'process_time' => '24-48',
                'process_work' => 'business hours',
                'process_list_1' => 'You will receive a personalized response from the',
                'process_list_2' => 'We may ask you for additional information to better handle your request',
                'process_list_3' => 'For urgent requests, please contact us by phone',
                'contact_title' => 'Do you need immediate assistance?',
                'phone' => 'Phone',
                'email' => 'Email',
                'address' => 'Address',
                'office_hours' => 'Office hours',
                'office_hours_value' => 'Mon-Sat: 9:00 AM - 7:00 PM',
                'assurance_text' => 'Your request has been received correctly and will be handled with the highest priority.',
                'footer_address' => 'Provincial Road 55, 73048 Nardò (LE)',
                'footer_vat' => 'VAT 12345678901',
                'footer_website' => 'Website',
                'footer_villas' => 'Our Villas',
                'footer_services' => 'Services',
                'footer_privacy' => 'Privacy Policy',
                'footer_copyright' => 'All rights reserved.',
                'footer_auto_message' => 'This message was sent in response to your contact request.',
            ],
            'fr' => [
                'logo_subtitle' => 'Confirmation de demande',
                'greeting' => 'Bonjour',
                'intro_text' => 'Nous vous remercions d\'avoir contacté',
                'intro_text_2' => 'Nous avons reçu votre demande et vous répondrons dans les plus brefs délais.',
                'confirmation_title' => 'Récapitulatif de votre demande',
                'request_number' => 'Numéro de demande',
                'date_sent' => 'Date d\'envoi',
                'department' => 'Département',
                'subject' => 'Objet',
                'your_message' => 'Votre message',
                'process_title' => 'Que se passe-t-il maintenant ?',
                'process_text' => 'Notre équipe examinera votre demande et vous contactera sous',
                'process_time' => '24-48',
                'process_work' => 'heures ouvrables',
                'process_list_1' => 'Vous recevrez une réponse personnalisée du',
                'process_list_2' => 'Nous pourrions vous demander des informations supplémentaires pour mieux traiter votre demande',
                'process_list_3' => 'Pour les demandes urgentes, veuillez nous contacter par téléphone',
                'contact_title' => 'Avez-vous besoin d\'assistance immédiate ?',
                'phone' => 'Téléphone',
                'email' => 'Email',
                'address' => 'Adresse',
                'office_hours' => 'Horaires d\'ouverture',
                'office_hours_value' => 'Lun-Sam: 9:00-19:00',
                'assurance_text' => 'Votre demande a été reçue correctement et sera traitée avec la plus haute priorité.',
                'footer_address' => 'Route Provinciale 55, 73048 Nardò (LE)',
                'footer_vat' => 'TVA 12345678901',
                'footer_website' => 'Site Web',
                'footer_villas' => 'Nos Villas',
                'footer_services' => 'Services',
                'footer_privacy' => 'Politique de Confidentialité',
                'footer_copyright' => 'Tous droits réservés.',
                'footer_auto_message' => 'Ce message a été envoyé en réponse à votre demande de contact.',
            ],
            'de' => [
                'logo_subtitle' => 'Anfragebestätigung',
                'greeting' => 'Hallo',
                'intro_text' => 'Vielen Dank, dass Sie',
                'intro_text_2' => 'kontaktiert haben. Wir haben Ihre Anfrage erhalten und werden Ihnen so schnell wie möglich antworten.',
                'confirmation_title' => 'Zusammenfassung Ihrer Anfrage',
                'request_number' => 'Anfragenummer',
                'date_sent' => 'Sendedatum',
                'department' => 'Abteilung',
                'subject' => 'Betreff',
                'your_message' => 'Ihre Nachricht',
                'process_title' => 'Was passiert jetzt?',
                'process_text' => 'Unser Team wird Ihre Anfrage prüfen und Sie innerhalb von',
                'process_time' => '24-48',
                'process_work' => 'Werksstunden kontaktieren',
                'process_list_1' => 'Sie erhalten eine personalisierte Antwort von der',
                'process_list_2' => 'Wir bitten Sie möglicherweise um zusätzliche Informationen, um Ihre Anfrage bestmöglich zu bearbeiten',
                'process_list_3' => 'Bei dringenden Anfragen kontaktieren Sie uns bitte telefonisch',
                'contact_title' => 'Benötigen Sie sofortige Hilfe?',
                'phone' => 'Telefon',
                'email' => 'E-Mail',
                'address' => 'Adresse',
                'office_hours' => 'Bürozeiten',
                'office_hours_value' => 'Mo-Sa: 9:00-19:00 Uhr',
                'assurance_text' => 'Ihre Anfrage wurde korrekt empfangen und wird mit höchster Priorität bearbeitet.',
                'footer_address' => 'Provinzstraße 55, 73048 Nardò (LE)',
                'footer_vat' => 'MwSt.-Nr. 12345678901',
                'footer_website' => 'Webseite',
                'footer_villas' => 'Unsere Villen',
                'footer_services' => 'Services',
                'footer_privacy' => 'Datenschutzerklärung',
                'footer_copyright' => 'Alle Rechte vorbehalten.',
                'footer_auto_message' => 'Diese Nachricht wurde als Antwort auf Ihre Kontaktanfrage gesendet.',
            ]
        ];
        
        return $translations[$this->locale] ?? $translations['it'];
    }
}