<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class TestEmail extends Command
{
    protected $signature = 'email:test {--to=}';
    protected $description = 'Test email configuration';

    public function handle()
    {
        $to = $this->option('to') ?? config('mail.from.address');
        
        $this->info("Testing email to: {$to}");
        
        try {
            Mail::raw('Test email from Methe Resort', function ($message) use ($to) {
                $message->to($to)
                        ->subject('Test Email Configuration')
                        ->from(config('mail.from.address'), config('mail.from.name'));
            });
            
            $this->info('✅ Email sent successfully!');
            Log::info('Test email sent successfully', ['to' => $to]);
            
        } catch (\Exception $e) {
            $this->error('❌ Error sending email: ' . $e->getMessage());
            Log::error('Test email failed', [
                'error' => $e->getMessage(),
                'to' => $to
            ]);
        }
        
        return 0;
    }
}