<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Carbon;

class Event extends Model
{
    use HasFactory, SoftDeletes;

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
        'time' => 'datetime',
        'max_attendees' => 'integer',
        'price' => 'decimal:2',
        'is_featured' => 'boolean',
        'published_at' => 'datetime',
        'metadata' => 'array'
    ];

    protected $appends = [
        'formatted_date',
        'formatted_time',
        'formatted_price',
        'image_url',
        'poster_url',
        'type_label',
        'status_label',
        'is_past',
        'is_upcoming'
    ];

    // RELAZIONI
    public function poster()
    {
        return $this->belongsTo(EventPoster::class, 'poster_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    // ACCESSOR
    public function getFormattedDateAttribute()
    {
        if (!$this->date) {
            return null;
        }
        return $this->date->format('d/m/Y');
    }

    public function getFormattedTimeAttribute()
    {
        if (!$this->time) {
            return '20:00';
        }
        
        // Se il time è già nel formato corretto
        if (strpos($this->time, ':') !== false) {
            return substr($this->time, 0, 5); // Prende solo HH:MM
        }
        
        // Altrimenti formatta
        try {
            return Carbon::createFromFormat('H:i:s', $this->time)->format('H:i');
        } catch (\Exception $e) {
            return '20:00';
        }
    }

    public function getFormattedPriceAttribute()
    {
        if ($this->price == 0) {
            return 'Gratuito';
        }
        return '€ ' . number_format($this->price, 2, ',', '.');
    }

    public function getImageUrlAttribute()
    {
        // Prima cerca nell'event metadata
        if (!empty($this->metadata) && isset($this->metadata['image_file'])) {
            $fileName = $this->metadata['image_file'];
            return asset('images/events/' . $fileName);
        }
        
        // Fallback: cerca nell'event poster
        if ($this->poster && $this->poster->image_path) {
            return $this->poster->image_url;
        }
        
        return null;
    }

    public function getPosterUrlAttribute()
    {
        return $this->image_url; // Stesso metodo per poster_url
    }

    public function getTypeLabelAttribute()
    {
        $labels = [
            'concerto' => 'Concerto',
            'matrimonio' => 'Matrimonio',
            'degustazione' => 'Degustazione',
            'conferenza' => 'Conferenza',
            'workshop' => 'Workshop',
            'festa' => 'Festa',
            'altro' => 'Altro'
        ];
        
        return $labels[$this->type] ?? 'Altro';
    }

    public function getStatusLabelAttribute()
    {
        $labels = [
            'draft' => 'Bozza',
            'published' => 'Pubblicato',
            'cancelled' => 'Cancellato',
            'completed' => 'Completato'
        ];
        
        return $labels[$this->status] ?? 'Bozza';
    }

    public function getIsPastAttribute()
    {
        if (!$this->date) {
            return false;
        }
        
        try {
            $eventDateTime = Carbon::parse($this->date->format('Y-m-d') . ' ' . $this->time);
            return $eventDateTime->isPast();
        } catch (\Exception $e) {
            return false;
        }
    }

    public function getIsUpcomingAttribute()
    {
        if (!$this->date) {
            return false;
        }
        
        try {
            $eventDateTime = Carbon::parse($this->date->format('Y-m-d') . ' ' . $this->time);
            $today = Carbon::today();
            $nextWeek = Carbon::today()->addDays(7);
            
            return $eventDateTime->isFuture() && 
                   $eventDateTime->between($today, $nextWeek);
        } catch (\Exception $e) {
            return false;
        }
    }

    // SCOPES
    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'published')
                    ->whereNull('deleted_at');
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    public function scopeUpcoming($query)
    {
        return $query->where('date', '>=', Carbon::today())
                    ->orderBy('date', 'asc')
                    ->orderBy('time', 'asc');
    }

    public function scopeForPublic($query)
    {
        return $query->where('status', 'published')
                    ->whereNull('deleted_at')
                    ->where('date', '>=', Carbon::today())
                    ->orderBy('date', 'asc')
                    ->orderBy('time', 'asc');
    }
}