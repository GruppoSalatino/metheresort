<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Inertia\Inertia;
use Illuminate\Support\Carbon;

class EventController extends Controller
{
    /**
     * Mostra la pagina degli eventi pubblica
     */
    public function index()
    {
        try {
            // Ottieni la data di oggi
            $today = Carbon::now()->startOfDay();
            
            // DEBUG: Log per vedere cosa sta succedendo
            \Log::info('Caricamento pagina eventi pubblica', ['today' => $today->format('Y-m-d')]);
            
            // Filtra gli eventi:
            // 1. Solo eventi pubblicati OPPURE eventi "in_arrivo"
            // 2. Non cancellati
            // 3. Con i dati del poster
            $events = Event::with(['poster'])
                ->where(function ($query) {
                    $query->where('status', 'pubblicato')
                          ->orWhere('status', 'in_arrivo');
                })
                ->whereNull('deleted_at')
                ->orderByRaw("
                    CASE 
                        WHEN status = 'pubblicato' THEN 1
                        WHEN status = 'in_arrivo' THEN 2
                        ELSE 3
                    END
                ")
                ->orderBy('date', 'asc')
                ->orderBy('time', 'asc')
                ->get()
                ->map(function ($event) use ($today) {
                    // DEBUG: Log di ogni evento
                    $eventDate = $event->date ? Carbon::parse($event->date)->startOfDay() : null;
                    $isFuture = $eventDate ? $eventDate >= $today : false;
                    
                    \Log::info('Evento elaborato', [
                        'id' => $event->id,
                        'title' => $event->title,
                        'status' => $event->status,
                        'date' => $event->date ? $event->date->format('Y-m-d') : null,
                        'is_future' => $isFuture,
                        'has_image' => !empty($event->metadata) && isset($event->metadata['image_file']),
                        'poster_id' => $event->poster_id
                    ]);
                    
                    return [
                        'id' => $event->id,
                        'title' => $event->title,
                        'description' => $event->description,
                        'date' => $event->date ? $event->date->format('Y-m-d') : null,
                        'time' => $event->time,
                        'formatted_time' => $this->formatTime($event->time),
                        'location' => $event->location,
                        'type' => $event->type,
                        'type_label' => $this->getTypeLabel($event->type),
                        'max_attendees' => $event->max_attendees,
                        'price' => $event->price,
                        'status' => $event->status,
                        'is_featured' => $event->is_featured,
                        'image_url' => $event->image_url,
                        'poster_url' => $event->poster_url,
                        'created_at' => $event->created_at ? $event->created_at->format('Y-m-d H:i:s') : null,
                        'updated_at' => $event->updated_at ? $event->updated_at->format('Y-m-d H:i:s') : null,
                        'is_future' => $isFuture,
                    ];
                });
            
            // DEBUG: Log del conteggio finale
            \Log::info('Eventi caricati per pagina pubblica', [
                'total' => $events->count(),
                'pubblicati' => $events->where('status', 'pubblicato')->count(),
                'in_arrivo' => $events->where('status', 'in_arrivo')->count(),
                'lista_titoli' => $events->pluck('title')->toArray()
            ]);
            
            return Inertia::render('Eventi', [
                'events' => $events,
            ]);
            
        } catch (\Exception $e) {
            \Log::error('Errore caricamento pagina eventi', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return redirect()->back()
                ->with('error', 'Errore nel caricamento degli eventi');
        }
    }
    
    /**
     * Formatta l'orario in formato leggibile
     */
    private function formatTime($time)
    {
        if (!$time) return '20:00';
        
        if (strpos($time, ':') !== false) {
            $parts = explode(':', $time);
            if (count($parts) >= 2) {
                return $parts[0] . ':' . $parts[1];
            }
        }
        
        return $time;
    }
    
    /**
     * Ottiene l'etichetta del tipo evento
     */
    private function getTypeLabel($type)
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
        
        return $types[$type] ?? 'Evento';
    }
}