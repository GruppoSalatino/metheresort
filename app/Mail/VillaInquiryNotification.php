<?php

namespace App\Mail;

use App\Models\VillaInquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class VillaInquiryNotification extends Mailable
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
        // Mittente sempre metheresort@gmail.com
        return $this->from('metheresort@gmail.com', 'Methe Resort')
                    ->subject($this->getSubject())
                    ->view('emails.villa-inquiry-notification')
                    ->with([
                        'inquiry' => $this->inquiry,
                        'villaName' => $this->inquiry->villa_name,
                        'fullName' => $this->inquiry->name . ' ' . $this->inquiry->surname,
                        'stayPeriod' => $this->inquiry->checkin_date && $this->inquiry->checkout_date
                            ? $this->inquiry->checkin_date->format('d/m/Y') . ' - ' . $this->inquiry->checkout_date->format('d/m/Y')
                            : $this->getTranslation('period_not_specified'),
                        'stayDays' => $this->inquiry->checkin_date && $this->inquiry->checkout_date
                            ? $this->inquiry->checkin_date->diffInDays($this->inquiry->checkout_date)
                            : null,
                        'locale' => $this->locale,
                        'translations' => $this->getTranslations(),
                        'client_locale' => $this->inquiry->language // Lingua del cliente per riferimento
                    ]);
    }
    
    private function getSubject()
    {
        $subjects = [
            'it' => 'Nuova richiesta per Villetta ' . $this->inquiry->villa_name . ' - Methe Resort',
            'en' => 'New request for Villa ' . $this->inquiry->villa_name . ' - Methe Resort',
            'fr' => 'Nouvelle demande pour Villa ' . $this->inquiry->villa_name . ' - Methe Resort',
            'de' => 'Neue Anfrage für Villa ' . $this->inquiry->villa_name . ' - Methe Resort',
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
                'logo_subtitle' => 'Lusso e tranquillità nel cuore del Salento',
                'email_title' => 'Nuova Richiesta Informazioni',
                'intro_text' => 'Ciao, hai ricevuto una nuova richiesta di informazioni per la',
                'details_below' => 'Di seguito tutti i dettagli del potenziale cliente.',
                'section_applicant' => 'Informazioni Richiedente',
                'label_fullname' => 'Nome e Cognome',
                'label_email' => 'Email',
                'label_phone' => 'Telefono',
                'label_date' => 'Data richiesta',
                'phone_not_provided' => 'Non fornito',
                'section_period' => 'Periodo di Soggiorno Richiesto',
                'label_checkin' => 'Check-in',
                'label_checkout' => 'Check-out',
                'label_duration' => 'Durata soggiorno',
                'label_notes' => 'Note',
                'period_note' => 'Periodo selezionato dal cliente',
                'period_not_specified' => 'Non specificato',
                'section_message' => 'Messaggio del Cliente',
                'cta_text' => 'Gestisci questa richiesta direttamente dal pannello di amministrazione',
                'cta_button' => 'Vai al Pannello Admin',
                'meta_request_id' => 'ID Richiesta',
                'meta_status' => 'Stato',
                'meta_status_new' => 'Nuova',
                'meta_villa' => 'Tipo Villetta',
                'meta_priority' => 'Priorità',
                'meta_priority_medium' => 'Media',
                'meta_client_language' => 'Lingua Cliente',
                'meta_ip' => 'IP Cliente',
                'footer_address' => 'Strada Provinciale 55, 73048 Nardò (LE)',
                'footer_phone' => 'Tel: +39 0831 123456',
                'footer_email' => 'Email: info@metheresort.it',
                'footer_website' => 'Sito Web',
                'footer_admin' => 'Admin',
                'footer_privacy' => 'Privacy',
                'footer_copyright' => 'Tutti i diritti riservati.',
                'footer_auto_message' => 'Questo messaggio è stato generato automaticamente dal sistema di gestione richieste.',
                'client_language' => 'Lingua del cliente:',
            ],
            'en' => [
                'logo_subtitle' => 'Luxury and tranquility in the heart of Salento',
                'email_title' => 'New Information Request',
                'intro_text' => 'Hello, you have received a new information request for',
                'details_below' => 'Below are all the details of the potential customer.',
                'section_applicant' => 'Applicant Information',
                'label_fullname' => 'Full Name',
                'label_email' => 'Email',
                'label_phone' => 'Phone',
                'label_date' => 'Request Date',
                'phone_not_provided' => 'Not provided',
                'section_period' => 'Requested Stay Period',
                'label_checkin' => 'Check-in',
                'label_checkout' => 'Check-out',
                'label_duration' => 'Stay duration',
                'label_notes' => 'Notes',
                'period_note' => 'Period selected by customer',
                'period_not_specified' => 'Not specified',
                'section_message' => 'Customer Message',
                'cta_text' => 'Manage this request directly from the administration panel',
                'cta_button' => 'Go to Admin Panel',
                'meta_request_id' => 'Request ID',
                'meta_status' => 'Status',
                'meta_status_new' => 'New',
                'meta_villa' => 'Villa Type',
                'meta_priority' => 'Priority',
                'meta_priority_medium' => 'Medium',
                'meta_client_language' => 'Client Language',
                'meta_ip' => 'Client IP',
                'footer_address' => 'Provincial Road 55, 73048 Nardò (LE)',
                'footer_phone' => 'Tel: +39 0831 123456',
                'footer_email' => 'Email: info@metheresort.it',
                'footer_website' => 'Website',
                'footer_admin' => 'Admin',
                'footer_privacy' => 'Privacy',
                'footer_copyright' => 'All rights reserved.',
                'footer_auto_message' => 'This message was automatically generated by the request management system.',
                'client_language' => 'Client language:',
            ],
            'fr' => [
                'logo_subtitle' => 'Luxe et tranquillité au cœur du Salento',
                'email_title' => 'Nouvelle Demande d\'Informations',
                'intro_text' => 'Bonjour, vous avez reçu une nouvelle demande d\'informations pour',
                'details_below' => 'Voici tous les détails du client potentiel.',
                'section_applicant' => 'Informations du Demandeur',
                'label_fullname' => 'Nom et Prénom',
                'label_email' => 'Email',
                'label_phone' => 'Téléphone',
                'label_date' => 'Date de la demande',
                'phone_not_provided' => 'Non fourni',
                'section_period' => 'Période de Séjour Demandée',
                'label_checkin' => 'Arrivée',
                'label_checkout' => 'Départ',
                'label_duration' => 'Durée du séjour',
                'label_notes' => 'Notes',
                'period_note' => 'Période sélectionnée par le client',
                'period_not_specified' => 'Non spécifié',
                'section_message' => 'Message du Client',
                'cta_text' => 'Gérez cette demande directement depuis le panneau d\'administration',
                'cta_button' => 'Aller au Panneau Admin',
                'meta_request_id' => 'ID Demande',
                'meta_status' => 'Statut',
                'meta_status_new' => 'Nouvelle',
                'meta_villa' => 'Type de Villa',
                'meta_priority' => 'Priorité',
                'meta_priority_medium' => 'Moyenne',
                'meta_client_language' => 'Langue du Client',
                'meta_ip' => 'IP Client',
                'footer_address' => 'Route Provinciale 55, 73048 Nardò (LE)',
                'footer_phone' => 'Tél: +39 0831 123456',
                'footer_email' => 'Email: info@metheresort.it',
                'footer_website' => 'Site Web',
                'footer_admin' => 'Admin',
                'footer_privacy' => 'Confidentialité',
                'footer_copyright' => 'Tous droits réservés.',
                'footer_auto_message' => 'Ce message a été généré automatiquement par le système de gestion des demandes.',
                'client_language' => 'Langue du client :',
            ],
            'de' => [
                'logo_subtitle' => 'Luxus und Ruhe im Herzen des Salento',
                'email_title' => 'Neue Informationsanfrage',
                'intro_text' => 'Hallo, Sie haben eine neue Informationsanfrage für',
                'details_below' => 'Nachfolgend alle Details des potenziellen Kunden.',
                'section_applicant' => 'Antragsteller Informationen',
                'label_fullname' => 'Vor- und Nachname',
                'label_email' => 'E-Mail',
                'label_phone' => 'Telefon',
                'label_date' => 'Anfragedatum',
                'phone_not_provided' => 'Nicht angegeben',
                'section_period' => 'Angefragter Aufenthaltszeitraum',
                'label_checkin' => 'Check-in',
                'label_checkout' => 'Check-out',
                'label_duration' => 'Aufenthaltsdauer',
                'label_notes' => 'Notizen',
                'period_note' => 'Vom Kunden ausgewählter Zeitraum',
                'period_not_specified' => 'Nicht angegeben',
                'section_message' => 'Kundennachricht',
                'cta_text' => 'Verwalten Sie diese Anfrage direkt über das Admin-Panel',
                'cta_button' => 'Zum Admin-Panel',
                'meta_request_id' => 'Anfrage-ID',
                'meta_status' => 'Status',
                'meta_status_new' => 'Neu',
                'meta_villa' => 'Villentyp',
                'meta_priority' => 'Priorität',
                'meta_priority_medium' => 'Mittel',
                'meta_client_language' => 'Kundensprache',
                'meta_ip' => 'Client-IP',
                'footer_address' => 'Provinzstraße 55, 73048 Nardò (LE)',
                'footer_phone' => 'Tel: +39 0831 123456',
                'footer_email' => 'E-Mail: info@metheresort.it',
                'footer_website' => 'Webseite',
                'footer_admin' => 'Admin',
                'footer_privacy' => 'Datenschutz',
                'footer_copyright' => 'Alle Rechte vorbehalten.',
                'footer_auto_message' => 'Diese Nachricht wurde automatisch vom Anfrageverwaltungssystem generiert.',
                'client_language' => 'Kundensprache:',
            ]
        ];
        
        return $translations[$this->locale] ?? $translations['it'];
    }
}