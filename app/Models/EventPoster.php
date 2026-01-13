<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class EventPoster extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'title',
        'description',
        'image_path',
        'status',
        'metadata'
    ];

    protected $casts = [
        'metadata' => 'array'
    ];

    protected $appends = [
        'image_url'
    ];

    // ACCESSOR
    public function getImageUrlAttribute()
    {
        if ($this->image_path) {
            // Rimuovi eventuali slash iniziali
            $cleanPath = ltrim($this->image_path, '/');
            return asset('images/events/' . $cleanPath);
        }
        return null;
    }

    // SCOPES
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeAvailable($query)
    {
        return $query->where('status', 'active')
                    ->whereNull('deleted_at');
    }
}