<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CookieConsent extends Model
{
    protected $fillable = [
        'session_id',
        'user_id',
        'consent_type',
        'preferences',
        'ip_address',
        'user_agent',
        'page_url',
        'country',
        'browser',
        'device_type',
        'operating_system'
    ];
    
    protected $casts = [
        'preferences' => 'array',
        'created_at' => 'datetime'
    ];
    
    // Relazione con l'utente (se registrato)
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    
    // Accessor per consenso leggibile
    public function getConsentTypeLabelAttribute()
    {
        return [
            'all' => 'Accetta Tutto',
            'selected' => 'Personalizzato',
            'rejected' => 'Rifiuta Tutto'
        ][$this->consent_type] ?? $this->consent_type;
    }
    
    // Accessor per preferenze formattate
    public function getFormattedPreferencesAttribute()
    {
        $prefs = $this->preferences ?? [];
        $labels = [];
        
        if ($prefs['analytics'] ?? false) $labels[] = '📊 Analitici';
        if ($prefs['marketing'] ?? false) $labels[] = '📢 Marketing';
        if ($prefs['preferences'] ?? false) $labels[] = '⚙️ Preferenze';
        
        return !empty($labels) ? implode(', ', $labels) : 'Solo Necessari';
    }
    
    // Scope per statistiche
    public function scopeToday($query)
    {
        return $query->whereDate('created_at', today());
    }
    
    public function scopeLastDays($query, $days = 7)
    {
        return $query->where('created_at', '>=', now()->subDays($days));
    }
    
    // Rileva informazioni dal user_agent
    public function detectBrowserInfo()
    {
        $ua = $this->user_agent ?? '';
        
        // Browser detection
        if (strpos($ua, 'Chrome') !== false) $this->browser = 'Chrome';
        elseif (strpos($ua, 'Firefox') !== false) $this->browser = 'Firefox';
        elseif (strpos($ua, 'Safari') !== false) $this->browser = 'Safari';
        elseif (strpos($ua, 'Edge') !== false) $this->browser = 'Edge';
        elseif (strpos($ua, 'Opera') !== false) $this->browser = 'Opera';
        else $this->browser = 'Altro';
        
        // OS detection
        if (strpos($ua, 'Windows') !== false) $this->operating_system = 'Windows';
        elseif (strpos($ua, 'Mac') !== false) $this->operating_system = 'macOS';
        elseif (strpos($ua, 'Linux') !== false) $this->operating_system = 'Linux';
        elseif (strpos($ua, 'Android') !== false) $this->operating_system = 'Android';
        elseif (strpos($ua, 'iPhone') !== false || strpos($ua, 'iPad') !== false) $this->operating_system = 'iOS';
        else $this->operating_system = 'Altro';
        
        // Device type
        if (strpos($ua, 'Mobile') !== false) $this->device_type = 'Mobile';
        elseif (strpos($ua, 'Tablet') !== false) $this->device_type = 'Tablet';
        else $this->device_type = 'Desktop';
    }
}