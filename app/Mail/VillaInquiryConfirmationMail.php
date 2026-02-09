<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class VillaInquiryConfirmationMail extends Mailable
{
    use Queueable, SerializesModels;

    public $data;

    /**
     * Create a new message instance.
     */
    public function __construct(array $data)
    {
        $this->data = $data;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        // Soggetti di conferma per ogni lingua
        $subjects = [
            'it' => 'Conferma richiesta informazioni - Villetta ' . $this->data['villa_name'] . ' - Methe Resort',
            'en' => 'Confirmation - ' . $this->data['villa_name'] . ' Villa Information Request - Methe Resort',
            'fr' => 'Confirmation - Demande d\'informations Villa ' . $this->data['villa_name'] . ' - Methe Resort',
            'de' => 'Bestätigung - Anfrage zur Villa ' . $this->data['villa_name'] . ' - Methe Resort'
        ];
        
        $lang = strtolower($this->data['lingua']);
        $subject = $subjects[$lang] ?? $subjects['it'];

        return $this->subject($subject)
                    ->view('emails.villa-inquiry-confirmation')
                    ->with([
                        'data' => $this->data
                    ]);
    }
}