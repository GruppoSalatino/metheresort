<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CookieConsent extends Model
{
    protected $fillable = [
        'session_id',
        'consent_type',
        'preferences',
        'user_agent'
    ];
    
    protected $casts = [
        'preferences' => 'array',
        'created_at' => 'datetime'
    ];
    
    // Accessor per consenso leggibile
    public function getConsentTypeLabelAttribute()
    {
        return [
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto'
        ][$this->consent_type] ?? $this->consent_type;
    }
}