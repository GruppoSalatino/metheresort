<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Event extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'title',
        'description',
        'date',
        'time',
        'location',
        'type',
        'max_attendees',
        'price',
        'poster_id',
        'status',
        'is_featured',
        'metadata',
        'published_at',
        'created_by',
        'updated_by'
    ];

    protected $casts = [
        'date' => 'date',
        'metadata' => 'array',
        'is_featured' => 'boolean',
        'published_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime'
    ];
    
    protected $appends = [
        'image_url', 
        'poster_url', 
        'formatted_date', 
        'formatted_time',
        'formatted_price',
        'status_label',
        'type_label',
        'is_past',
        'is_upcoming'
    ];

    public function poster()
    {
        return $this->belongsTo(EventPoster::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
    
    /**
     * Ottieni l'URL dell'immagine dell'evento con FIX AUTOMATICO
     */
    public function getImageUrlAttribute()
    {
        $metadata = $this->metadata ?? [];
        
        if (isset($metadata['image_file'])) {
            $fileName = $metadata['image_file'];
            
            // FIX AUTOMATICO: Se il nome inizia con la data di oggi, rimuovila
            $today = now()->format('d-m-Y');
            $todayPattern = '/' . preg_quote($today . '-', '/') . '/';
            
            // Rimuovi qualsiasi data all'inizio del file (formato dd-mm-yyyy-)
            $cleanFileName = preg_replace('/^\d{2}-\d{2}-\d{4}-/', '', $fileName);
            
            // Se dopo la pulizia il nome è vuoto, usa l'originale
            if (empty($cleanFileName)) {
                $cleanFileName = $fileName;
            }
            
            return asset('images/events/' . $cleanFileName);
        }
        
        return null;
    }
    
    /**
     * Ottieni l'URL del poster associato
     */
    public function getPosterUrlAttribute()
    {
        if ($this->poster && $this->poster->image_path) {
            return $this->poster->image_url;
        }
        
        return null;
    }
    
    /**
     * Ottieni la data formattata
     */
    public function getFormattedDateAttribute()
    {
        return $this->date ? $this->date->format('d/m/Y') : null;
    }
    
    /**
     * Ottieni l'ora formattata
     */
    public function getFormattedTimeAttribute()
    {
        if (!$this->time) {
            return null;
        }
        
        try {
            $time = \DateTime::createFromFormat('H:i:s', $this->time);
            if ($time) {
                return $time->format('H:i');
            }
        } catch (\Exception $e) {
            // Se non riesce a parsare, restituisci il valore originale
        }
        
        return $this->time;
    }
    
    /**
     * Ottieni il prezzo formattato
     */
    public function getFormattedPriceAttribute()
    {
        if (is_null($this->price) || $this->price == 0) {
            return 'Gratuito';
        }
        
        return '€ ' . number_format($this->price, 2, ',', '.');
    }
    
    /**
     * Ottieni lo stato tradotto
     */
    public function getStatusLabelAttribute()
    {
        $statuses = [
            'draft' => 'Bozza',
            'published' => 'Pubblicato',
            'cancelled' => 'Cancellato',
            'completed' => 'Completato'
        ];
        
        return $statuses[$this->status] ?? $this->status;
    }
    
    /**
     * Ottieni il tipo tradotto
     */
    public function getTypeLabelAttribute()
    {
        $types = [
            'concerto' => 'Concerto',
            'matrimonio' => 'Matrimonio',
            'degustazione' => 'Degustazione',
            'conferenza' => 'Conferenza',
            'workshop' => 'Workshop',
            'festa' => 'Festa',
            'altro' => 'Altro'
        ];
        
        return $types[$this->type] ?? $this->type;
    }
    
    /**
     * Verifica se l'evento è passato
     */
    public function getIsPastAttribute()
    {
        if (!$this->date) {
            return false;
        }
        
        return $this->date->isPast();
    }
    
    /**
     * Verifica se l'evento è imminente
     */
    public function getIsUpcomingAttribute()
    {
        if (!$this->date || $this->is_past) {
            return false;
        }
        
        return $this->date->diffInDays(now()) <= 7;
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopeDraft($query)
    {
        return $query->where('status', 'draft');
    }

    public function scopeUpcoming($query)
    {
        return $query->where('date', '>=', now()->toDateString());
    }

    public function scopePast($query)
    {
        return $query->where('date', '<', now()->toDateString());
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }
    
    /**
     * Clean file name from date prefixes
     */
    public static function cleanFileName($fileName)
    {
        // Remove any date prefix (format: dd-mm-yyyy-)
        return preg_replace('/^\d{2}-\d{2}-\d{4}-/', '', $fileName);
    }
}