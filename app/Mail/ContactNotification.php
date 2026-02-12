<?php

namespace App\Mail;

use App\Models\ContactInquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactNotification extends Mailable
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
            'en' => 'New Contact Request - Methe Resort',
            'fr' => 'Nouvelle Demande de Contact - Methe Resort',
            'de' => 'Neue Kontaktanfrage - Methe Resort',
            default => 'Nuova Richiesta Contatto - Methe Resort',
        };
        
        return $this->subject($subject)
                    ->view('emails.contact-notification')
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
                'logo_subtitle' => 'Lusso e tranquillità nel cuore del Salento',
                'email_title' => 'Nuova Richiesta Contatto',
                'intro_text' => 'Ciao, hai ricevuto una nuova richiesta di contatto dal sito web. Di seguito tutti i dettagli del potenziale cliente.',
                'department_badge' => 'Dipartimento',
                'section_applicant' => 'Informazioni Richiedente',
                'label_fullname' => 'Nome e Cognome',
                'label_email' => 'Email',
                'label_phone' => 'Telefono',
                'label_date' => 'Data richiesta',
                'phone_not_provided' => 'Non fornito',
                'section_details' => 'Dettaglio Richiesta',
                'label_subject' => 'Oggetto',
                'label_department' => 'Dipartimento',
                'label_language' => 'Lingua',
                'section_message' => 'Messaggio del Cliente',
                'cta_text' => 'Gestisci questa richiesta direttamente dal pannello di amministrazione',
                'cta_button' => 'Vai alle Richieste Contatto',
                'meta_request_id' => 'ID Richiesta',
                'meta_status' => 'Stato',
                'meta_status_new' => 'Nuova',
                'meta_priority' => 'Priorità',
                'meta_priority_normal' => 'Normale',
                'meta_ip' => 'IP Cliente',
                'footer_address' => 'Strada Provinciale 55, 73048 Nardò (LE)',
                'footer_phone' => 'Tel: +39 0831 123456',
                'footer_email' => 'Email: info@metheresort.it',
                'footer_website' => 'Sito Web',
                'footer_admin' => 'Admin',
                'footer_privacy' => 'Privacy',
                'footer_copyright' => 'Tutti i diritti riservati.',
                'footer_auto_message' => 'Questo messaggio è stato generato automaticamente dal sistema di gestione richieste.',
            ],
            'en' => [
                'logo_subtitle' => 'Luxury and tranquility in the heart of Salento',
                'email_title' => 'New Contact Request',
                'intro_text' => 'Hello, you have received a new contact request from the website. Below are all the details of the potential customer.',
                'department_badge' => 'Department',
                'section_applicant' => 'Applicant Information',
                'label_fullname' => 'Full Name',
                'label_email' => 'Email',
                'label_phone' => 'Phone',
                'label_date' => 'Request Date',
                'phone_not_provided' => 'Not provided',
                'section_details' => 'Request Details',
                'label_subject' => 'Subject',
                'label_department' => 'Department',
                'label_language' => 'Language',
                'section_message' => 'Customer Message',
                'cta_text' => 'Manage this request directly from the administration panel',
                'cta_button' => 'Go to Contact Requests',
                'meta_request_id' => 'Request ID',
                'meta_status' => 'Status',
                'meta_status_new' => 'New',
                'meta_priority' => 'Priority',
                'meta_priority_normal' => 'Normal',
                'meta_ip' => 'Client IP',
                'footer_address' => 'Provincial Road 55, 73048 Nardò (LE)',
                'footer_phone' => 'Tel: +39 0831 123456',
                'footer_email' => 'Email: info@metheresort.it',
                'footer_website' => 'Website',
                'footer_admin' => 'Admin',
                'footer_privacy' => 'Privacy',
                'footer_copyright' => 'All rights reserved.',
                'footer_auto_message' => 'This message was automatically generated by the request management system.',
            ],
            'fr' => [
                'logo_subtitle' => 'Luxe et tranquillité au cœur du Salento',
                'email_title' => 'Nouvelle Demande de Contact',
                'intro_text' => 'Bonjour, vous avez reçu une nouvelle demande de contact depuis le site web. Voici tous les détails du client potentiel.',
                'department_badge' => 'Département',
                'section_applicant' => 'Informations du Demandeur',
                'label_fullname' => 'Nom et Prénom',
                'label_email' => 'Email',
                'label_phone' => 'Téléphone',
                'label_date' => 'Date de la demande',
                'phone_not_provided' => 'Non fourni',
                'section_details' => 'Détails de la Demande',
                'label_subject' => 'Objet',
                'label_department' => 'Département',
                'label_language' => 'Langue',
                'section_message' => 'Message du Client',
                'cta_text' => 'Gérez cette demande directement depuis le panneau d\'administration',
                'cta_button' => 'Voir les Demandes de Contact',
                'meta_request_id' => 'ID Demande',
                'meta_status' => 'Statut',
                'meta_status_new' => 'Nouvelle',
                'meta_priority' => 'Priorité',
                'meta_priority_normal' => 'Normale',
                'meta_ip' => 'IP Client',
                'footer_address' => 'Route Provinciale 55, 73048 Nardò (LE)',
                'footer_phone' => 'Tél: +39 0831 123456',
                'footer_email' => 'Email: info@metheresort.it',
                'footer_website' => 'Site Web',
                'footer_admin' => 'Admin',
                'footer_privacy' => 'Confidentialité',
                'footer_copyright' => 'Tous droits réservés.',
                'footer_auto_message' => 'Ce message a été généré automatiquement par le système de gestion des demandes.',
            ],
            'de' => [
                'logo_subtitle' => 'Luxus und Ruhe im Herzen des Salento',
                'email_title' => 'Neue Kontaktanfrage',
                'intro_text' => 'Hallo, Sie haben eine neue Kontaktanfrage von der Website erhalten. Nachfolgend alle Details des potenziellen Kunden.',
                'department_badge' => 'Abteilung',
                'section_applicant' => 'Antragsteller Informationen',
                'label_fullname' => 'Vor- und Nachname',
                'label_email' => 'E-Mail',
                'label_phone' => 'Telefon',
                'label_date' => 'Anfragedatum',
                'phone_not_provided' => 'Nicht angegeben',
                'section_details' => 'Anfragedetails',
                'label_subject' => 'Betreff',
                'label_department' => 'Abteilung',
                'label_language' => 'Sprache',
                'section_message' => 'Kundennachricht',
                'cta_text' => 'Verwalten Sie diese Anfrage direkt über das Admin-Panel',
                'cta_button' => 'Zu den Kontaktanfragen',
                'meta_request_id' => 'Anfrage-ID',
                'meta_status' => 'Status',
                'meta_status_new' => 'Neu',
                'meta_priority' => 'Priorität',
                'meta_priority_normal' => 'Normal',
                'meta_ip' => 'Client-IP',
                'footer_address' => 'Provinzstraße 55, 73048 Nardò (LE)',
                'footer_phone' => 'Tel: +39 0831 123456',
                'footer_email' => 'E-Mail: info@metheresort.it',
                'footer_website' => 'Webseite',
                'footer_admin' => 'Admin',
                'footer_privacy' => 'Datenschutz',
                'footer_copyright' => 'Alle Rechte vorbehalten.',
                'footer_auto_message' => 'Diese Nachricht wurde automatisch vom Anfrageverwaltungssystem generiert.',
            ]
        ];
        
        return $translations[$this->locale] ?? $translations['it'];
    }
}