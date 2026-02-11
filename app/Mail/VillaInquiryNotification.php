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

    public function __construct(VillaInquiry $inquiry, array $villaConfig)
    {
        $this->inquiry = $inquiry;
        $this->villaConfig = $villaConfig;
    }

    public function build()
    {
        // Mittente sempre info@test.metheresort.it
        return $this->from('info@test.metheresort.it', 'Methe Resort')
                    ->subject('Nuova richiesta per Villetta ' . $this->inquiry->villa_name . ' - Methe Resort')
                    ->view('emails.villa-inquiry-notification')
                    ->with([
                        'inquiry' => $this->inquiry,
                        'villaName' => $this->inquiry->villa_name,
                        'fullName' => $this->inquiry->name . ' ' . $this->inquiry->surname,
                        'stayPeriod' => $this->inquiry->checkin_date && $this->inquiry->checkout_date
                            ? $this->inquiry->checkin_date->format('d/m/Y') . ' - ' . $this->inquiry->checkout_date->format('d/m/Y')
                            : 'Non specificato',
                        'stayDays' => $this->inquiry->checkin_date && $this->inquiry->checkout_date
                            ? $this->inquiry->checkin_date->diffInDays($this->inquiry->checkout_date)
                            : null
                    ]);
    }
}
