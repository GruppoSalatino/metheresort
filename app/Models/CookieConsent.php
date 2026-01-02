<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CookieConsent extends Model
{
    protected $fillable = [
        'session_id',
        'consent_type',
        'preferences',
        'ip_address',
        'user_agent',
        'page_url'
    ];
    
    protected $casts = [
        'preferences' => 'array',
        'created_at' => 'datetime'
    ];
    
    // Scope per tipi di consenso
    public function scopeByType($query, $type)
    {
        return $query->where('consent_type', $type);
    }
    
    // Scope per periodo
    public function scopeRecent($query, $days = 7)
    {
        return $query->where('created_at', '>=', now()->subDays($days));
    }
    
    // Accessor per consenso leggibile
    public function getConsentTypeLabelAttribute()
    {
        $labels = [
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto'
        ];
        
        return $labels[$this->consent_type] ?? $this->consent_type;
    }
}