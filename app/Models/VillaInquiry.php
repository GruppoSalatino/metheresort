<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class VillaInquiry extends Model
{
    use HasFactory, SoftDeletes;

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
        'metadata' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime'
    ];

    protected $appends = [
        'full_name',
        'stay_days',
        'formatted_checkin',
        'formatted_checkout',
        'formatted_created'
    ];

    // Accessors
    public function getFullNameAttribute()
    {
        return trim($this->name . ' ' . $this->surname);
    }

    public function getStayDaysAttribute()
    {
        if ($this->checkin_date && $this->checkout_date) {
            return $this->checkin_date->diffInDays($this->checkout_date);
        }
        return null;
    }

    public function getFormattedCheckinAttribute()
    {
        return $this->checkin_date ? $this->checkin_date->format('d/m/Y') : null;
    }

    public function getFormattedCheckoutAttribute()
    {
        return $this->checkout_date ? $this->checkout_date->format('d/m/Y') : null;
    }

    public function getFormattedCreatedAttribute()
    {
        return $this->created_at ? $this->created_at->format('d/m/Y H:i') : null;
    }

    // Scopes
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

    public function scopeSearch($query, $search)
    {
        return $query->where(function ($q) use ($search) {
            $q->where('name', 'like', "%{$search}%")
              ->orWhere('surname', 'like', "%{$search}%")
              ->orWhere('email', 'like', "%{$search}%")
              ->orWhere('phone', 'like', "%{$search}%")
              ->orWhere('villa_name', 'like', "%{$search}%");
        });
    }

    public function scopeDateRange($query, $from, $to)
    {
        if ($from) {
            $query->whereDate('created_at', '>=', $from);
        }
        if ($to) {
            $query->whereDate('created_at', '<=', $to);
        }
        return $query;
    }

    public function scopeCheckinRange($query, $from, $to)
    {
        if ($from) {
            $query->whereDate('checkin_date', '>=', $from);
        }
        if ($to) {
            $query->whereDate('checkin_date', '<=', $to);
        }
        return $query;
    }

    // Helper per email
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
    
    public function wasEmailSentRecently($type, $minutes = 5)
    {
        if (!isset($this->metadata['emails_sent'][$type])) {
            return false;
        }
        
        $sentAt = \Carbon\Carbon::parse($this->metadata['emails_sent'][$type]);
        return $sentAt->diffInMinutes(now()) < $minutes;
    }
}