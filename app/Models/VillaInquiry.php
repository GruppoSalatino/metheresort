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
        'metadata' => 'array'
    ];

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