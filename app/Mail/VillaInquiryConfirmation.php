<?php

namespace App\Mail;

use App\Models\VillaInquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class VillaInquiryConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public $inquiry;
    public $villaConfig;
    public $locale;

    public function __construct(VillaInquiry $inquiry, array $villaConfig, $locale = 'it')
    {
        $this->inquiry = $inquiry;
        $this->villaConfig = $villaConfig;
        $this->locale = $locale;
    }

    public function build()
    {
        // Soggetto tradotto
        $subject = $this->getSubject();
        
        return $this->from('metheresort@gmail.com', 'Methe Resort')
                    ->replyTo('metheresort@gmail.com', 'Methe Resort')
                    ->subject($subject)
                    ->view('emails.villa-inquiry-confirmation')
                    ->with([
                        'inquiry' => $this->inquiry,
                        'villaName' => $this->inquiry->villa_name,
                        'fullName' => $this->inquiry->name . ' ' . $this->inquiry->surname,
                        'stayPeriod' => $this->inquiry->checkin_date && $this->inquiry->checkout_date 
                            ? $this->inquiry->checkin_date->format('d/m/Y') . ' - ' . $this->inquiry->checkout_date->format('d/m/Y')
                            : $this->getTranslation('period_not_specified'),
                        'locale' => $this->locale,
                        'translations' => $this->getTranslations()
                    ]);
    }
    
    private function getSubject()
    {
        $subjects = [
            'it' => 'Conferma richiesta per Villetta ' . $this->inquiry->villa_name . ' - Methe Resort',
            'en' => 'Confirmation of request for Villa ' . $this->inquiry->villa_name . ' - Methe Resort',
            'fr' => 'Confirmation de demande pour Villa ' . $this->inquiry->villa_name . ' - Methe Resort',
            'de' => 'Bestätigung der Anfrage für Villa ' . $this->inquiry->villa_name . ' - Methe Resort',
        ];
        
        return $subjects[$this->locale] ?? $subjects['it'];
    }
    
    private function getTranslation($key)
    {
        $translations = $this->getTranslations();
        return $translations[$key] ?? $key;
    }
    
    private function getTranslations()
    {
        $translations = [
            'it' => [
                'logo_subtitle' => 'Conferma richiesta ricevuta',
                'greeting' => 'Ciao',
                'intro_text' => 'Ti ringraziamo per aver contattato il',
                'intro_text_2' => 'Abbiamo ricevuto la tua richiesta di informazioni per la',
                'and' => 'e',
                'we_are_happy' => 'siamo lieti di assisterti nella pianificazione del tuo soggiorno.',
                'confirmation_title' => 'Riepilogo della tua richiesta',
                'request_number' => 'Numero richiesta',
                'date_sent' => 'Data invio',
                'requested_period' => 'Periodo richiesto',
                'stay_duration' => 'Durata soggiorno',
                'days' => 'giorni',
                'period_not_specified' => 'Non specificato',
                'process_title' => 'Cosa succede ora?',
                'process_text' => 'Il nostro team di consulenti esaminerà la tua richiesta e ti contatterà entro',
                'process_time' => '24-48 ore',
                'process_work' => 'lavorative per:',
                'process_list_1' => 'Fornirti tutte le informazioni dettagliate sulla Villetta',
                'process_list_2' => 'Verificare la disponibilità per le date da te selezionate',
                'process_list_3' => 'Comunicarti i prezzi, le condizioni e le offerte speciali',
                'process_list_4' => 'Assisterti nella prenotazione e rispondere a tutte le tue domande',
                'contact_title' => 'Hai bisogno di assistenza immediata?',
                'phone' => 'Telefono',
                'email' => 'Email',
                'address' => 'Indirizzo',
                'office_hours' => 'Orari ufficio',
                'office_hours_value' => 'Lun-Sab: 9:00-19:00',
                'cta_title' => 'Scopri di più sulla Villetta',
                'cta_text' => 'Nel frattempo, puoi esplorare tutti i dettagli, le foto e i servizi della tua villetta preferita direttamente sul nostro sito.',
                'cta_button' => 'Vedi Villetta',
                'assurance_text' => 'La tua richiesta è stata ricevuta correttamente e verrà gestita con la massima priorità.',
                'footer_address' => 'Strada Provinciale 55, 73048 Nardò (LE)',
                'footer_vat' => 'P.IVA 12345678901',
                'footer_website' => 'Sito Web',
                'footer_villas' => 'Le Nostre Villette',
                'footer_services' => 'Servizi',
                'footer_privacy' => 'Privacy Policy',
                'footer_terms' => 'Termini di Servizio',
                'footer_copyright' => 'Tutti i diritti riservati.',
                'footer_auto_message' => 'Questo messaggio è stato inviato in risposta alla tua richiesta di informazioni.',
            ],
            'en' => [
                'logo_subtitle' => 'Request Confirmation',
                'greeting' => 'Hello',
                'intro_text' => 'Thank you for contacting',
                'intro_text_2' => 'We have received your information request for',
                'and' => 'and',
                'we_are_happy' => 'we are happy to assist you in planning your stay.',
                'confirmation_title' => 'Summary of your request',
                'request_number' => 'Request number',
                'date_sent' => 'Date sent',
                'requested_period' => 'Requested period',
                'stay_duration' => 'Stay duration',
                'days' => 'days',
                'period_not_specified' => 'Not specified',
                'process_title' => 'What happens now?',
                'process_text' => 'Our team of consultants will review your request and contact you within',
                'process_time' => '24-48',
                'process_work' => 'business hours to:',
                'process_list_1' => 'Provide you with all detailed information about Villa',
                'process_list_2' => 'Check availability for the dates you selected',
                'process_list_3' => 'Inform you about prices, conditions, and special offers',
                'process_list_4' => 'Assist you with booking and answer all your questions',
                'contact_title' => 'Do you need immediate assistance?',
                'phone' => 'Phone',
                'email' => 'Email',
                'address' => 'Address',
                'office_hours' => 'Office hours',
                'office_hours_value' => 'Mon-Sat: 9:00 AM - 7:00 PM',
                'cta_title' => 'Discover more about Villa',
                'cta_text' => 'In the meantime, you can explore all the details, photos, and services of your favorite villa directly on our website.',
                'cta_button' => 'View Villa',
                'assurance_text' => 'Your request has been received correctly and will be handled with the highest priority.',
                'footer_address' => 'Provincial Road 55, 73048 Nardò (LE)',
                'footer_vat' => 'VAT 12345678901',
                'footer_website' => 'Website',
                'footer_villas' => 'Our Villas',
                'footer_services' => 'Services',
                'footer_privacy' => 'Privacy Policy',
                'footer_terms' => 'Terms of Service',
                'footer_copyright' => 'All rights reserved.',
                'footer_auto_message' => 'This message was sent in response to your information request.',
            ],
            'fr' => [
                'logo_subtitle' => 'Confirmation de demande',
                'greeting' => 'Bonjour',
                'intro_text' => 'Nous vous remercions d\'avoir contacté',
                'intro_text_2' => 'Nous avons reçu votre demande d\'informations pour',
                'and' => 'et',
                'we_are_happy' => 'nous sommes heureux de vous aider à planifier votre séjour.',
                'confirmation_title' => 'Récapitulatif de votre demande',
                'request_number' => 'Numéro de demande',
                'date_sent' => 'Date d\'envoi',
                'requested_period' => 'Période demandée',
                'stay_duration' => 'Durée du séjour',
                'days' => 'jours',
                'period_not_specified' => 'Non spécifié',
                'process_title' => 'Que se passe-t-il maintenant ?',
                'process_text' => 'Notre équipe de conseillers examinera votre demande et vous contactera sous',
                'process_time' => '24-48',
                'process_work' => 'heures ouvrables pour :',
                'process_list_1' => 'Vous fournir toutes les informations détaillées sur la Villa',
                'process_list_2' => 'Vérifier la disponibilité pour les dates que vous avez sélectionnées',
                'process_list_3' => 'Vous communiquer les prix, les conditions et les offres spéciales',
                'process_list_4' => 'Vous assister dans la réservation et répondre à toutes vos questions',
                'contact_title' => 'Avez-vous besoin d\'assistance immédiate ?',
                'phone' => 'Téléphone',
                'email' => 'Email',
                'address' => 'Adresse',
                'office_hours' => 'Horaires d\'ouverture',
                'office_hours_value' => 'Lun-Sam: 9:00-19:00',
                'cta_title' => 'En savoir plus sur la Villa',
                'cta_text' => 'En attendant, vous pouvez explorer tous les détails, photos et services de votre villa préférée directement sur notre site.',
                'cta_button' => 'Voir la Villa',
                'assurance_text' => 'Votre demande a été reçue correctement et sera traitée avec la plus haute priorité.',
                'footer_address' => 'Route Provinciale 55, 73048 Nardò (LE)',
                'footer_vat' => 'TVA 12345678901',
                'footer_website' => 'Site Web',
                'footer_villas' => 'Nos Villas',
                'footer_services' => 'Services',
                'footer_privacy' => 'Politique de Confidentialité',
                'footer_terms' => 'Conditions d\'Utilisation',
                'footer_copyright' => 'Tous droits réservés.',
                'footer_auto_message' => 'Ce message a été envoyé en réponse à votre demande d\'informations.',
            ],
            'de' => [
                'logo_subtitle' => 'Anfragebestätigung',
                'greeting' => 'Hallo',
                'intro_text' => 'Vielen Dank, dass Sie',
                'intro_text_2' => 'kontaktiert haben. Wir haben Ihre Informationsanfrage für',
                'and' => 'und',
                'we_are_happy' => 'erhalten und freuen uns, Ihnen bei der Planung Ihres Aufenthalts zu helfen.',
                'confirmation_title' => 'Zusammenfassung Ihrer Anfrage',
                'request_number' => 'Anfragenummer',
                'date_sent' => 'Sendedatum',
                'requested_period' => 'Angefragter Zeitraum',
                'stay_duration' => 'Aufenthaltsdauer',
                'days' => 'Tage',
                'period_not_specified' => 'Nicht angegeben',
                'process_title' => 'Was passiert jetzt?',
                'process_text' => 'Unser Beraterteam wird Ihre Anfrage prüfen und Sie innerhalb von',
                'process_time' => '24-48',
                'process_work' => 'Werksstunden kontaktieren, um:',
                'process_list_1' => 'Ihnen alle detaillierten Informationen über Villa',
                'process_list_2' => 'Die Verfügbarkeit für die von Ihnen ausgewählten Daten zu prüfen',
                'process_list_3' => 'Ihnen Preise, Bedingungen und Sonderangebote mitzuteilen',
                'process_list_4' => 'Sie bei der Buchung zu unterstützen und alle Ihre Fragen zu beantworten',
                'contact_title' => 'Benötigen Sie sofortige Hilfe?',
                'phone' => 'Telefon',
                'email' => 'E-Mail',
                'address' => 'Adresse',
                'office_hours' => 'Bürozeiten',
                'office_hours_value' => 'Mo-Sa: 9:00-19:00 Uhr',
                'cta_title' => 'Erfahren Sie mehr über Villa',
                'cta_text' => 'In der Zwischenzeit können Sie alle Details, Fotos und Dienstleistungen Ihrer Lieblingsvilla direkt auf unserer Website erkunden.',
                'cta_button' => 'Villa ansehen',
                'assurance_text' => 'Ihre Anfrage wurde korrekt empfangen und wird mit höchster Priorität bearbeitet.',
                'footer_address' => 'Provinzstraße 55, 73048 Nardò (LE)',
                'footer_vat' => 'MwSt.-Nr. 12345678901',
                'footer_website' => 'Webseite',
                'footer_villas' => 'Unsere Villen',
                'footer_services' => 'Services',
                'footer_privacy' => 'Datenschutzerklärung',
                'footer_terms' => 'Nutzungsbedingungen',
                'footer_copyright' => 'Alle Rechte vorbehalten.',
                'footer_auto_message' => 'Diese Nachricht wurde als Antwort auf Ihre Informationsanfrage gesendet.',
            ]
        ];
        
        return $translations[$this->locale] ?? $translations['it'];
    }
}