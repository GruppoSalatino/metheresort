<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class EventPoster extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'title',
        'description',
        'image_path',
        'status',
        'metadata'
    ];

    protected $casts = [
        'metadata' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime'
    ];

    // Aggiungi accessor alla lista
    protected $appends = ['image_url'];
    
    /**
     * Accessor per ottenere l'URL completo dell'immagine
     */
    public function getImageUrlAttribute()
    {
        if (!$this->image_path) {
            return null;
        }
        
        // Controlla se è già un URL completo
        if (filter_var($this->image_path, FILTER_VALIDATE_URL)) {
            return $this->image_path;
        }
        
        // Se inizia con http, restituiscilo così com'è
        if (strpos($this->image_path, 'http') === 0) {
            return $this->image_path;
        }
        
        // Altrimenti costruisci l'URL pubblico
        // Assumendo che image_path contenga solo il nome del file
        return asset('images/events/' . $this->image_path);
    }

    public function events()
    {
        return $this->hasMany(Event::class);
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeInactive($query)
    {
        return $query->where('status', 'inactive');
    }

    public function scopeArchived($query)
    {
        return $query->where('status', 'archived');
    }
}