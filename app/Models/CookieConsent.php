<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CookieConsent extends Model
{
    protected $fillable = [
        'session_id',
        'consent_type',
        'preferences',
        'user_agent',
        'browser',
        'device_type'
    ];
    
    protected $casts = [
        'preferences' => 'array',
        'created_at' => 'datetime'
    ];
    
    // Etichetta per tipo di consenso
    public function getConsentTypeLabelAttribute()
    {
        return [
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto'
        ][$this->consent_type] ?? $this->consent_type;
    }
    
    // Rileva browser e dispositivo dal user_agent
    public function detectBrowserInfo()
    {
        $ua = $this->user_agent ?? '';
        
        // Browser detection
        if (stripos($ua, 'Chrome') !== false) $this->browser = 'Chrome';
        elseif (stripos($ua, 'Firefox') !== false) $this->browser = 'Firefox';
        elseif (stripos($ua, 'Safari') !== false && stripos($ua, 'Chrome') === false) $this->browser = 'Safari';
        elseif (stripos($ua, 'Edge') !== false) $this->browser = 'Edge';
        elseif (stripos($ua, 'Opera') !== false) $this->browser = 'Opera';
        else $this->browser = 'Altro';
        
        // Device type
        if (stripos($ua, 'Mobile') !== false) $this->device_type = 'Mobile';
        elseif (stripos($ua, 'Tablet') !== false) $this->device_type = 'Tablet';
        else $this->device_type = 'Desktop';
        
        return $this;
    }
}