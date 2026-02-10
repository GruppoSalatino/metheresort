<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\VillaInquiry;
use App\Mail\VillaInquiryNotification;
use App\Mail\VillaInquiryConfirmation;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class TestVillaEmails extends Command
{
    protected $signature = 'email:test-villa {email} {villa=malvasia}';
    protected $description = 'Test villa inquiry emails';

    public function handle()
    {
        $testEmail = $this->argument('email');
        $villaSlug = $this->argument('villa');
        
        // Crea un'istanza fittizia
        $inquiry = new VillaInquiry([
            'villa_name' => ucfirst($villaSlug),
            'villa_slug' => $villaSlug,
            'name' => 'Mario',
            'surname' => 'Rossi',
            'email' => $testEmail,
            'phone' => '1234567890',
            'checkin_date' => now()->addDays(30),
            'checkout_date' => now()->addDays(37),
            'message' => 'Questo è un messaggio di test per verificare il funzionamento delle email.',
            'privacy_accepted' => true,
            'language' => 'it',
            'status' => 'new',
            'created_at' => now()
        ]);
        
        $inquiry->id = 9999; // ID fittizio per il test
        
        $villaConfig = [
            'name' => ucfirst($villaSlug),
            'admin_email' => 'alessandrorigido5@gmail.com',
            'reply_to' => 'alessandrorigido5@gmail.com'
        ];
        
        $this->info('Testing emails for villa: ' . $villaSlug);
        $this->info('Admin email: ' . $villaConfig['admin_email']);
        $this->info('User email: ' . $testEmail);
        
        try {
            // Test email all'admin
            $this->info('Sending admin notification...');
            Mail::to($villaConfig['admin_email'])
                ->send(new VillaInquiryNotification($inquiry, $villaConfig));
            $this->info('✓ Admin notification sent');
            
            // Test email di conferma
            $this->info('Sending user confirmation...');
            Mail::to($testEmail)
                ->send(new VillaInquiryConfirmation($inquiry, $villaConfig));
            $this->info('✓ User confirmation sent');
            
            Log::info('Test emails sent successfully', [
                'admin_to' => $villaConfig['admin_email'],
                'user_to' => $testEmail,
                'villa' => $villaSlug
            ]);
            
        } catch (\Exception $e) {
            $this->error('Error: ' . $e->getMessage());
            Log::error('Test villa emails failed', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
        }
    }
}