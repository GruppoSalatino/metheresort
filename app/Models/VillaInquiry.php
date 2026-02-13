<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class VillaInquiry extends Model
{
    use HasFactory, SoftDeletes;

    // Aggiungi questo attributo
    protected $emailSent = false;

    protected $fillable = [
        'villa_name',
        'villa_slug',
        'name',
        'surname',
        'email',
        'phone',
        'checkin_date',
        'checkout_date',
        'message',
        'privacy_accepted',
        'language',
        'status',
        'source_ip',
        'user_agent',
        'metadata'
    ];

    protected $casts = [
        'privacy_accepted' => 'boolean',
        'checkin_date' => 'date',
        'checkout_date' => 'date',
        'metadata' => 'array'
    ];

    // Helper per prevenire invii multipli
    public function markEmailAsSent($type)
    {
        $metadata = $this->metadata ?? [];
        $metadata['emails_sent'] = $metadata['emails_sent'] ?? [];
        $metadata['emails_sent'][$type] = now()->toIso8601String();
        $metadata['email_sent_count'] = ($metadata['email_sent_count'] ?? 0) + 1;
        
        $this->update(['metadata' => $metadata]);
    }
    
    public function hasEmailBeenSent($type)
    {
        return isset($this->metadata['emails_sent'][$type]);
    }
    
    // Preventiva loop controllando tempo tra invii
    public function wasEmailSentRecently($type, $minutes = 5)
    {
        if (!isset($this->metadata['emails_sent'][$type])) {
            return false;
        }
        
        $sentAt = \Carbon\Carbon::parse($this->metadata['emails_sent'][$type]);
        return $sentAt->diffInMinutes(now()) < $minutes;
    }
    
    // Helper per nome completo
    public function getFullNameAttribute()
    {
        return $this->name . ' ' . $this->surname;
    }

    // Helper per periodo soggiorno
    public function getStayPeriodAttribute()
    {
        if ($this->checkin_date && $this->checkout_date) {
            return $this->checkin_date->format('d/m/Y') . ' - ' . $this->checkout_date->format('d/m/Y');
        }
        return 'Non specificato';
    }

    // Helper per giorni di soggiorno
    public function getStayDaysAttribute()
    {
        if ($this->checkin_date && $this->checkout_date) {
            return $this->checkin_date->diffInDays($this->checkout_date);
        }
        return null;
    }

    // Scope per status
    public function scopeStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    public function scopeNew($query)
    {
        return $query->where('status', 'new');
    }

    public function scopeRead($query)
    {
        return $query->where('status', 'read');
    }

    public function scopeReplied($query)
    {
        return $query->where('status', 'replied');
    }

    public function scopeVilla($query, $villaSlug)
    {
        return $query->where('villa_slug', $villaSlug);
    }

    // Scope per ricerca
    public function scopeSearch($query, $search)
    {
        return $query->where(function ($q) use ($search) {
            $q->where('name', 'like', "%{$search}%")
              ->orWhere('surname', 'like', "%{$search}%")
              ->orWhere('email', 'like', "%{$search}%")
              ->orWhere('villa_name', 'like', "%{$search}%");
        });
    }
}