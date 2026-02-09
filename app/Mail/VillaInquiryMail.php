<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class VillaInquiryMail extends Mailable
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
        $subject = $this->data['subject'] . ' - ' . $this->data['nome_completo'];
        
        return $this->subject($subject)
                    ->replyTo($this->data['email'], $this->data['nome_completo'])
                    ->view('emails.villa-inquiry')
                    ->with([
                        'data' => $this->data
                    ]);
    }
}