<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class ContactInquiry extends Model
{
    use HasFactory, SoftDeletes; // Assicurati che SoftDeletes sia presente

    protected $fillable = [
        'name',
        'surname',
        'email',
        'phone',
        'subject',
        'message',
        'privacy_accepted',
        'language',
        'status',
        'department',
        'source_ip',
        'user_agent',
        'metadata'
    ];

    protected $casts = [
        'privacy_accepted' => 'boolean',
        'metadata' => 'array'
    ];

    // Helper per nome completo
    public function getFullNameAttribute()
    {
        return $this->name . ' ' . $this->surname;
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

    public function scopeDepartment($query, $department)
    {
        return $query->where('department', $department);
    }

    // Scope per ricerca
    public function scopeSearch($query, $search)
    {
        return $query->where(function ($q) use ($search) {
            $q->where('name', 'like', "%{$search}%")
              ->orWhere('surname', 'like', "%{$search}%")
              ->orWhere('email', 'like', "%{$search}%")
              ->orWhere('subject', 'like', "%{$search}%")
              ->orWhere('message', 'like', "%{$search}%")
              ->orWhere('department', 'like', "%{$search}%");
        });
    }

    // Dipartimenti disponibili
    public static function getDepartments($locale = 'it')
    {
        if ($locale === 'it') {
            return [
                'info' => 'Informazioni Generali',
                'reservations' => 'Prenotazioni',
                'restaurant' => 'Ristorante & Bar',
                'spa' => 'Resort & Spa',
                'weddings' => 'Matrimoni',
                'events' => 'Eventi',
                'other' => 'Altro'
            ];
        }
        
        // Puoi aggiungere traduzioni per altre lingue se necessario
        return [
            'info' => 'General Info',
            'reservations' => 'Reservations',
            'restaurant' => 'Restaurant & Bar',
            'spa' => 'Resort & Spa',
            'weddings' => 'Weddings',
            'events' => 'Events',
            'other' => 'Other'
        ];
    }

    // Badge color per status
    public function getStatusColorAttribute()
    {
        return match($this->status) {
            'new' => 'red',
            'read' => 'yellow',
            'replied' => 'green',
            'archived' => 'gray',
            default => 'blue'
        };
    }
}