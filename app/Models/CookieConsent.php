<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CookieConsent extends Model
{
    protected $table = 'cookie_consents';
    
    protected $fillable = [
        'session_id',
        'user_id',
        'consent_type',
        'preferences',
        'user_agent',
        'browser',
        'device_type',
        'ip_address'
    ];
    
    protected $casts = [
        'preferences' => 'array',
        'created_at' => 'datetime'
    ];
    
    /**
     * Relazione con l'utente (se loggato)
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    
    /**
     * Accessor per consenso leggibile
     */
    public function getConsentTypeLabelAttribute(): string
    {
        return [
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto'
        ][$this->consent_type] ?? $this->consent_type;
    }
    
    /**
     * Accessor per dispositivo formattato
     */
    public function getFormattedDeviceAttribute(): string
    {
        if (!$this->device_type) return 'Desktop';
        
        return match(strtolower($this->device_type)) {
            'mobile' => 'Mobile',
            'tablet' => 'Tablet',
            default => 'Desktop'
        };
    }
}