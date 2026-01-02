<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class CookieConsentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        $consents = [
            ['all', ['analytics' => true, 'marketing' => true, 'preferences' => true, 'necessary' => true]],
            ['selected', ['analytics' => true, 'marketing' => false, 'preferences' => true, 'necessary' => true]],
            ['rejected', ['analytics' => false, 'marketing' => false, 'preferences' => false, 'necessary' => true]],
        ];

        for ($i = 0; $i < 50; $i++) {
            CookieConsent::create([
                'session_id' => 'test_session_'.$i,
                'consent_type' => $consents[array_rand($consents)][0],
                'preferences' => $consents[array_rand($consents)][1],
                'ip_address' => '192.168.1.'.rand(1, 255),
                'user_agent' => 'Mozilla/5.0 Test Browser',
                'page_url' => '/test-page-'.rand(1, 10),
                'created_at' => now()->subDays(rand(0, 30)),
            ]);
        }
    }
}
