<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Event;
use App\Models\EventPoster;
use App\Models\Admin;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Carbon;

class DashboardAdminController extends Controller
{
    /**
     * Dashboard principale admin
     */
    public function index()
    {
        try {
            $users = User::select('id', 'name', 'email', 'created_at', 'updated_at')
                ->orderBy('created_at', 'desc')
                ->get();
            
            // Aggiungi questa sezione per gli amministratori
            $admins = Admin::select('id', 'name', 'email', 'role', 'is_active', 'created_at', 'updated_at')
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($admin) {
                    return [
                        'id' => $admin->id,
                        'name' => $admin->name,
                        'email' => $admin->email,
                        'role' => $admin->role,
                        'is_active' => (bool) $admin->is_active,
                        'is_admin' => true, // Flag per identificare come admin nel frontend
                        'created_at' => $admin->created_at,
                        'updated_at' => $admin->updated_at,
                    ];
                });
            
            // Ottieni la data di oggi per filtrare eventi passati e futuri
            $today = Carbon::today();
            
            $events = Event::with(['poster', 'creator', 'updater'])
                ->whereNull('deleted_at')
                ->orderByRaw("
                    CASE 
                        WHEN status = 'pubblicato' AND date >= ? THEN 1
                        WHEN status = 'pubblicato' AND date < ? THEN 2
                        WHEN status = 'in_arrivo' THEN 3
                        WHEN status = 'bozza' THEN 4
                        WHEN status = 'cancellato' THEN 5
                        ELSE 6
                    END
                ", [$today->format('Y-m-d'), $today->format('Y-m-d')])
                ->orderBy('date', 'asc')
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($event) use ($today) {
                    // Determina se l'evento è passato, futuro o in arrivo
                    $isPast = false;
                    $isFuture = false;
                    $isUpcomingManual = false;
                    
                    if ($event->date) {
                        $eventDate = Carbon::parse($event->date);
                        $isPast = $eventDate < $today;
                        $isFuture = $eventDate >= $today;
                    }
                    
                    if ($event->status === 'in_arrivo') {
                        $isUpcomingManual = true;
                    }
                    
                    // Calcola giorni rimanenti o passati
                    $daysDiff = null;
                    if ($event->date) {
                        $daysDiff = $today->diffInDays(Carbon::parse($event->date), false);
                    }
                    
                    return [
                        'id' => $event->id,
                        'title' => $event->title,
                        'description' => $event->description,
                        'date' => $event->date ? $event->date->format('Y-m-d') : null,
                        'time' => $event->time,
                        'location' => $event->location,
                        'type' => $event->type,
                        'type_label' => $this->getTypeLabel($event->type),
                        'max_attendees' => $event->max_attendees,
                        'price' => $event->price,
                        'status' => $event->status,
                        'status_label' => $this->getStatusLabel($event->status),
                        'is_featured' => $event->is_featured,
                        'is_past' => $isPast, // Nuovo campo: evento passato
                        'is_future' => $isFuture, // Nuovo campo: evento futuro
                        'is_upcoming_manual' => $isUpcomingManual, // Nuovo campo: evento in arrivo manuale
                        'days_diff' => $daysDiff, // Nuovo campo: giorni rimanenti/passati
                        'poster_id' => $event->poster_id,
                        'created_by' => $event->created_by,
                        'updated_by' => $event->updated_by,
                        'created_at' => $event->created_at,
                        'updated_at' => $event->updated_at,
                        'image_url' => $event->image_url,
                        'poster_url' => $event->poster_url,
                        'metadata' => $event->metadata,
                    ];
                });
            
            // Separa gli eventi in categorie per il frontend
            $upcomingEvents = $events->filter(function($event) {
                return $event['is_upcoming_manual'] && $event['status'] === 'in_arrivo';
            })->values();
            
            $publishedEvents = $events->filter(function($event) {
                return $event['status'] === 'pubblicato' && !$event['is_upcoming_manual'];
            })->values();
            
            $pastEvents = $events->filter(function($event) {
                return $event['status'] === 'pubblicato' && $event['is_past'];
            })->values();
            
            $futureEvents = $events->filter(function($event) {
                return $event['status'] === 'pubblicato' && $event['is_future'];
            })->values();
            
            $deletedEvents = Event::onlyTrashed()
                ->with(['poster', 'creator', 'updater'])
                ->orderBy('deleted_at', 'desc')
                ->get()
                ->map(function ($event) {
                    return [
                        'id' => $event->id,
                        'title' => $event->title,
                        'description' => $event->description,
                        'date' => $event->date ? $event->date->format('Y-m-d') : null,
                        'time' => $event->time,
                        'location' => $event->location,
                        'type' => $event->type,
                        'type_label' => $this->getTypeLabel($event->type),
                        'status' => $event->status,
                        'is_featured' => $event->is_featured,
                        'poster_id' => $event->poster_id,
                        'image_url' => $event->image_url,
                        'poster_url' => $event->poster_url,
                        'deleted_at' => $event->deleted_at ? $event->deleted_at->format('Y-m-d H:i:s') : null,
                    ];
                });
            
            $posters = EventPoster::active()
                ->orderBy('created_at', 'desc')
                ->get();
            
            $settings = [
                'site_name' => Cache::get('site_name', config('app.name', 'Admin Panel')),
                'admin_email' => Cache::get('admin_email', auth()->guard('admin')->user()->email),
                'timezone' => Cache::get('timezone', config('app.timezone', 'UTC')),
                'items_per_page' => Cache::get('items_per_page', 10),
            ];
            
            $eventTypes = [
                'concerto' => 'Concerto',
                'aperitivo' => 'Aperitivo',
                'cena' => 'Cena',
                'osservazione_stelle' => 'Osservazione Stelle',
                'festa' => 'Festa',
                'decorazioni' => 'Decorazioni',
                'altro' => 'Altro'
            ];
            
            $eventStatuses = [
                'bozza' => 'Bozza',
                'pubblicato' => 'Pubblicato',
                'cancellato' => 'Cancellato',
                'in_arrivo' => 'In Arrivo'
            ];
            
            $currentAdmin = Auth::guard('admin')->user();
            
            return Inertia::render('Admin/DashboardAdmin', [
                'users' => $users,
                'admins' => $admins,
                'events' => $events,
                'upcomingEvents' => $upcomingEvents, // Eventi in arrivo (manuali)
                'publishedEvents' => $publishedEvents, // Tutti gli eventi pubblicati
                'pastEvents' => $pastEvents, // Eventi passati
                'futureEvents' => $futureEvents, // Eventi futuri
                'deletedEvents' => $deletedEvents,
                'posters' => $posters,
                'eventTypes' => $eventTypes,
                'eventStatuses' => $eventStatuses,
                'settings' => $settings,
                'auth' => [
                    'user' => [
                        'id' => $currentAdmin->id,
                        'name' => $currentAdmin->name,
                        'email' => $currentAdmin->email,
                        'role' => $currentAdmin->role,
                        'is_super_admin' => $currentAdmin->is_super_admin,
                        'is_active' => $currentAdmin->is_active,
                    ]
                ]
            ]);
            
        } catch (\Exception $e) {
            Log::error('Errore Dashboard Admin: ' . $e->getMessage(), [
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return redirect()->back()
                ->with('error', 'Errore nel caricamento della dashboard: ' . $e->getMessage());
        }
    }
        
    /**
     * Ottiene l'etichetta del tipo evento
     */
    private function getTypeLabel($type)
    {
        $types = [
            'concerto' => 'Concerto',
            'aperitivo' => 'Aperitivo',
            'cena' => 'Cena',
            'osservazione_stelle' => 'Osservazione Stelle',
            'festa' => 'Festa',
            'decorazioni' => 'Decorazioni',
            'altro' => 'Altro'
        ];
        
        return $types[$type] ?? 'Evento';
    }
    
    /**
     * Ottiene l'etichetta dello stato evento
     */
    private function getStatusLabel($status)
    {
        $statuses = [
            'bozza' => 'Bozza',
            'pubblicato' => 'Pubblicato',
            'cancellato' => 'Cancellato',
            'in_arrivo' => 'In Arrivo'
        ];
        
        return $statuses[$status] ?? $status;
    }
    
    /**
     * API per ottenere eventi (per tabella admin)
     */
    public function getEvents()
    {
        try {
            $today = Carbon::today();
            
            $events = Event::with(['poster', 'creator'])
                ->whereNull('deleted_at')
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($event) use ($today) {
                    // Aggiungi campi aggiuntivi per il frontend
                    $isPast = false;
                    if ($event->date) {
                        $eventDate = Carbon::parse($event->date);
                        $isPast = $eventDate < $today;
                    }
                    
                    return [
                        'id' => $event->id,
                        'title' => $event->title,
                        'description' => $event->description,
                        'date' => $event->date ? $event->date->format('Y-m-d') : null,
                        'time' => $event->time,
                        'location' => $event->location,
                        'type' => $event->type,
                        'type_label' => $this->getTypeLabel($event->type),
                        'status' => $event->status,
                        'status_label' => $this->getStatusLabel($event->status),
                        'is_featured' => $event->is_featured,
                        'is_past' => $isPast,
                        'image_url' => $event->image_url,
                        'poster_url' => $event->poster_url,
                        'created_at' => $event->created_at,
                        'updated_at' => $event->updated_at,
                    ];
                });
            
            return response()->json([
                'success' => true,
                'data' => $events
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Errore nel recupero degli eventi'
            ], 500);
        }
    }
    
    /**
     * Crea nuovo evento
     */
    public function storeEvent(Request $request)
    {
        Log::info('Creazione nuovo evento', ['request' => $request->all(), 'files' => $request->hasFile('image')]);
        
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date' => 'required|date',
            'time' => 'required|date_format:H:i',
            'location' => 'required|string|max:500',
            'type' => 'required|in:concerto,aperitivo,cena,osservazione_stelle,festa,decorazioni,altro',
            'max_attendees' => 'nullable|integer|min:1',
            'price' => 'nullable|numeric|min:0|max:999999.99',
            'poster_id' => 'nullable|exists:event_posters,id',
            'status' => 'required|in:bozza,pubblicato,cancellato,in_arrivo',
            'is_featured' => 'sometimes|boolean',
            'create_poster' => 'sometimes|boolean',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ], [
            'poster_id.exists' => 'La locandina selezionata non esiste nel database.',
            'price.max' => 'Il prezzo non può superare 999999.99',
            'image.max' => 'L\'immagine non può superare 5MB',
        ]);
        
        if ($validator->fails()) {
            Log::error('Validazione fallita evento', ['errors' => $validator->errors()->all()]);
            return redirect()->back()
                ->withErrors($validator)
                ->withInput()
                ->with('error', 'Errore di validazione dei dati: ' . implode(', ', $validator->errors()->all()));
        }
        
        try {
            $data = [
                'title' => $request->title,
                'description' => $request->description,
                'date' => $request->date,
                'time' => $request->time,
                'location' => $request->location,
                'type' => $request->type,
                'status' => $request->status,
                'max_attendees' => $request->filled('max_attendees') ? (int) $request->max_attendees : 100,
                'price' => $request->filled('price') ? (float) $request->price : 0.00,
                'poster_id' => $request->filled('poster_id') && $request->poster_id !== '' ? (int) $request->poster_id : null,
                'is_featured' => $request->boolean('is_featured', false),
                'created_by' => Auth::id(),
                'updated_by' => Auth::id(),
            ];
            
            // Gestione published_at
            if ($data['status'] === 'pubblicato') {
                $data['published_at'] = now();
                Log::info('Evento pubblicato, impostato published_at', ['published_at' => $data['published_at']]);
            }
            
            // Gestione immagine
            $metadata = [];
            if ($request->hasFile('image')) {
                $imageFile = $request->file('image');
                Log::info('Caricamento immagine evento', [
                    'original_name' => $imageFile->getClientOriginalName(),
                    'size' => $imageFile->getSize(),
                    'mime' => $imageFile->getMimeType()
                ]);
                
                // Genera nome file sicuro
                $originalName = pathinfo($imageFile->getClientOriginalName(), PATHINFO_FILENAME);
                $extension = $imageFile->getClientOriginalExtension();
                $slug = Str::slug($originalName);
                $uniqueId = uniqid();
                $fileName = "{$slug}-{$uniqueId}.{$extension}";
                
                // Assicurati che la cartella esista
                $imagesPath = public_path('images/events');
                if (!File::exists($imagesPath)) {
                    File::makeDirectory($imagesPath, 0755, true);
                    Log::info('Creata cartella immagini eventi', ['path' => $imagesPath]);
                }
                
                // Salva immagine
                $imageFile->move($imagesPath, $fileName);
                
                if (!File::exists($imagesPath . '/' . $fileName)) {
                    throw new \Exception("Impossibile salvare il file: {$fileName}");
                }
                
                Log::info('Immagine salvata con successo', ['file_name' => $fileName]);
                
                $metadata = [
                    'image_file' => $fileName,
                    'original_name' => $imageFile->getClientOriginalName(),
                    'uploaded_at' => now()->toISOString(),
                    'uploaded_by' => Auth::id(),
                ];
                
                // Se richiesto, crea poster
                if ($request->boolean('create_poster', false)) {
                    $poster = EventPoster::create([
                        'title' => $data['title'] . ' - Poster',
                        'description' => $data['description'],
                        'image_path' => $fileName,
                        'status' => 'active',
                        'metadata' => [
                            'event_id' => null,
                            'auto_created' => true,
                            'created_by' => Auth::id(),
                        ]
                    ]);
                    $data['poster_id'] = $poster->id;
                    Log::info('Poster creato automaticamente', ['poster_id' => $poster->id]);
                }
            }
            
            $data['metadata'] = $metadata;
            
            // Crea evento
            $event = Event::create($data);
            Log::info('Evento creato con successo', ['event_id' => $event->id, 'status' => $event->status]);
            
            // Aggiorna poster se creato automaticamente
            if (isset($poster)) {
                $poster->metadata = array_merge($poster->metadata ?? [], ['event_id' => $event->id]);
                $poster->save();
            }
            
            return redirect()->back()
                ->with('success', 'Evento creato con successo!')
                ->with('event_id', $event->id);
            
        } catch (\Exception $e) {
            Log::error('Errore creazione evento', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return redirect()->back()
                ->with('error', 'Errore del server: ' . $e->getMessage())
                ->withInput();
        }
    }
    
    /**
     * Script per FIXARE i file esistenti
     */
    public function fixExistingImages()
    {
        try {
            $events = Event::all();
            $fixed = 0;
            $errors = [];
            
            foreach ($events as $event) {
                $metadata = $event->metadata ?? [];
                
                if (isset($metadata['image_file'])) {
                    $oldFileName = $metadata['image_file'];
                    
                    // Se il nome inizia con una data (formato dd-mm-yyyy-)
                    if (preg_match('/^(\d{2}-\d{2}-\d{4}-)(.+)$/', $oldFileName, $matches)) {
                        $newFileName = $matches[2]; // Rimuovi la data
                        
                        $oldPath = public_path('images/events/' . $oldFileName);
                        $newPath = public_path('images/events/' . $newFileName);
                        
                        if (File::exists($oldPath)) {
                            // Rinomina il file
                            File::move($oldPath, $newPath);
                            
                            // Aggiorna il metadata
                            $metadata['image_file'] = $newFileName;
                            $event->metadata = $metadata;
                            $event->save();
                            
                            $fixed++;
                        } else {
                            $errors[] = "File non trovato: {$oldFileName}";
                        }
                    }
                }
            }
            
            return response()->json([
                'message' => 'Fix completato',
                'fixed_files' => $fixed,
                'errors' => $errors
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Aggiorna evento esistente
     */
    public function updateEvent(Request $request, Event $event)
    {
        Log::info('Aggiornamento evento', [
            'event_id' => $event->id,
            'request' => $request->except(['image', '_method', '_token']),
            'has_image' => $request->hasFile('image'),
            'old_status' => $event->status,
            'new_status' => $request->status
        ]);
        
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date' => 'required|date',
            'time' => 'required|date_format:H:i',
            'location' => 'required|string|max:500',
            'type' => 'required|in:concerto,aperitivo,cena,osservazione_stelle,festa,decorazioni,altro',
            'max_attendees' => 'nullable|integer|min:1',
            'price' => 'nullable|numeric|min:0|max:999999.99',
            'poster_id' => 'nullable|exists:event_posters,id',
            'status' => 'required|in:bozza,pubblicato,cancellato,in_arrivo',
            'is_featured' => 'sometimes|boolean',
            'create_poster' => 'sometimes|boolean',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);
        
        if ($validator->fails()) {
            Log::error('Validazione fallita aggiornamento evento', ['errors' => $validator->errors()->all()]);
            return redirect()->back()
                ->withErrors($validator)
                ->withInput()
                ->with('error', 'Errore di validazione: ' . implode(', ', $validator->errors()->all()));
        }
        
        try {
            // Prepara i nuovi dati
            $data = [
                'title' => $request->title,
                'description' => $request->description,
                'date' => $request->date,
                'time' => $request->time,
                'location' => $request->location,
                'type' => $request->type,
                'status' => $request->status,
                'max_attendees' => $request->filled('max_attendees') ? (int) $request->max_attendees : 100,
                'price' => $request->filled('price') ? (float) $request->price : 0.00,
                'poster_id' => $request->filled('poster_id') && $request->poster_id !== '' ? (int) $request->poster_id : null,
                'is_featured' => $request->boolean('is_featured', false),
                'updated_by' => Auth::id(),
                'updated_at' => now(),
            ];
            
            // Gestione published_at - LOGICA MIGLIORATA
            Log::info('Gestione published_at', [
                'old_status' => $event->status,
                'new_status' => $request->status,
                'current_published_at' => $event->published_at
            ]);
            
            if ($request->status === 'pubblicato' && $event->status !== 'pubblicato') {
                // Se sta passando da un altro stato a "pubblicato"
                $data['published_at'] = now();
                Log::info('Impostato published_at: nuovo evento pubblicato', ['published_at' => $data['published_at']]);
            } elseif ($request->status === 'pubblicato' && $event->status === 'pubblicato') {
                // Se era già pubblicato e rimane pubblicato, mantieni la data originale
                $data['published_at'] = $event->published_at;
                Log::info('Mantenuto published_at esistente', ['published_at' => $data['published_at']]);
            } else {
                // Se non è pubblicato, rimuovi published_at
                $data['published_at'] = null;
                Log::info('Rimosso published_at: evento non più pubblicato');
            }
            
            // Gestione immagine
            $metadata = $event->metadata ?? [];
            
            if ($request->hasFile('image')) {
                $imageFile = $request->file('image');
                Log::info('Caricamento nuova immagine evento', [
                    'original_name' => $imageFile->getClientOriginalName(),
                    'size' => $imageFile->getSize()
                ]);
                
                // Genera nome file
                $originalName = pathinfo($imageFile->getClientOriginalName(), PATHINFO_FILENAME);
                $extension = $imageFile->getClientOriginalExtension();
                $timestamp = now()->timestamp;
                $slug = Str::slug($originalName);
                $fileName = "{$slug}-{$timestamp}.{$extension}";
                
                // Elimina vecchia immagine se esiste
                if (isset($metadata['image_file'])) {
                    $oldPath = public_path('images/events/' . $metadata['image_file']);
                    if (File::exists($oldPath)) {
                        File::delete($oldPath);
                        Log::info('Eliminata vecchia immagine', ['file' => $metadata['image_file']]);
                    }
                }
                
                // Assicurati che la cartella esista
                $imagesPath = public_path('images/events');
                if (!File::exists($imagesPath)) {
                    File::makeDirectory($imagesPath, 0755, true);
                    Log::info('Creata cartella immagini eventi', ['path' => $imagesPath]);
                }
                
                // Salva nuova immagine
                try {
                    $imageFile->move($imagesPath, $fileName);
                    
                    // Verifica che il file sia stato salvato
                    if (!File::exists($imagesPath . '/' . $fileName)) {
                        throw new \Exception("Impossibile salvare il file: {$fileName}");
                    }
                    
                    Log::info('Nuova immagine salvata', ['file_name' => $fileName]);
                    
                    // Aggiorna metadata
                    $metadata['image_file'] = $fileName;
                    $metadata['original_name'] = $imageFile->getClientOriginalName();
                    $metadata['uploaded_at'] = now()->toISOString();
                    $metadata['uploaded_by'] = Auth::id();
                    $metadata['updated_at'] = now()->toISOString();
                    
                } catch (\Exception $e) {
                    Log::error('Errore salvataggio immagine', ['error' => $e->getMessage()]);
                    throw $e;
                }
                
                // Se richiesto, crea poster
                if ($request->boolean('create_poster', false)) {
                    try {
                        $poster = EventPoster::create([
                            'title' => $data['title'] . ' - Poster',
                            'description' => $data['description'],
                            'image_path' => $fileName,
                            'status' => 'active',
                            'metadata' => [
                                'event_id' => $event->id,
                                'auto_created' => true,
                                'created_by' => Auth::id(),
                                'image_file' => $fileName,
                                'original_name' => $imageFile->getClientOriginalName(),
                                'created_at' => now()->toISOString()
                            ]
                        ]);
                        $data['poster_id'] = $poster->id;
                        Log::info('Poster creato automaticamente durante update', ['poster_id' => $poster->id]);
                    } catch (\Exception $e) {
                        Log::warning('Errore creazione poster automatico', ['error' => $e->getMessage()]);
                        // Non blocchiamo l'update dell'evento se fallisce la creazione del poster
                    }
                }
            }
            
            // Aggiorna metadata nel modello
            if (!empty($metadata)) {
                $data['metadata'] = $metadata;
            }
            
            // AGGIORNA L'EVENTO
            $event->update($data);
            
            // RICARICA L'EVENTO PER VERIFICARE L'UPDATE
            $event->refresh();
            
            Log::info('Evento aggiornato con successo', [
                'event_id' => $event->id,
                'new_status' => $event->status,
                'published_at' => $event->published_at,
                'is_featured' => $event->is_featured
            ]);
            
            return redirect()->back()
                ->with('success', 'Evento aggiornato con successo!')
                ->with('event_id', $event->id)
                ->with('updated_data', [
                    'title' => $event->title,
                    'status' => $event->status,
                    'date' => $event->date ? $event->date->format('d/m/Y') : null,
                    'time' => $event->time
                ]);
            
        } catch (\Exception $e) {
            Log::error('Errore aggiornamento evento', [
                'event_id' => $event->id,
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return redirect()->back()
                ->with('error', 'Errore nell\'aggiornamento: ' . $e->getMessage())
                ->withInput()
                ->with('error_details', [
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]);
        }
    }
        
    /**
     * Soft delete evento (sposta nel cestino)
     */
    public function destroy($id)
    {
        try {
            $event = Event::findOrFail($id);
            $event->delete();
            
            Log::info('Evento spostato nel cestino', ['event_id' => $id, 'title' => $event->title]);
            
            return redirect()->back()
                ->with('success', 'Evento spostato nel cestino!');
                
        } catch (\Exception $e) {
            Log::error('Errore eliminazione evento', ['event_id' => $id, 'error' => $e->getMessage()]);
            return redirect()->back()
                ->with('error', 'Errore nell\'eliminazione: ' . $e->getMessage());
        }
    }
    
    /**
     * Ripristina evento dal cestino
     */
    public function restore($id)
    {
        try {
            $event = Event::onlyTrashed()->findOrFail($id);
            $event->restore();
            
            // Aggiorna updated_by
            $event->updated_by = Auth::id();
            $event->save();
            
            Log::info('Evento ripristinato dal cestino', ['event_id' => $id, 'title' => $event->title]);
            
            return redirect()->back()
                ->with('success', 'Evento ripristinato dal cestino!');
                
        } catch (\Exception $e) {
            Log::error('Errore ripristino evento', ['event_id' => $id, 'error' => $e->getMessage()]);
            return redirect()->back()
                ->with('error', 'Errore nel ripristino: ' . $e->getMessage());
        }
    }
    
    /**
     * Elimina definitivamente evento
     */
    public function forceDelete($id)
    {
        try {
            $event = Event::onlyTrashed()->findOrFail($id);
            
            // Elimina immagine se esiste
            $metadata = $event->metadata ?? [];
            if (isset($metadata['image_file'])) {
                $imagePath = public_path('images/events/' . $metadata['image_file']);
                if (File::exists($imagePath)) {
                    File::delete($imagePath);
                    Log::info('Eliminata immagine evento', ['file' => $metadata['image_file']]);
                }
            }
            
            // Se esiste un poster associato, elimina anche la sua immagine
            if ($event->poster && $event->poster->image_path) {
                $posterImagePath = public_path('images/events/' . $event->poster->image_path);
                if (File::exists($posterImagePath)) {
                    File::delete($posterImagePath);
                    Log::info('Eliminata immagine poster', ['file' => $event->poster->image_path]);
                }
                // Elimina il poster stesso
                $event->poster->delete();
                Log::info('Eliminato poster associato', ['poster_id' => $event->poster->id]);
            }
            
            $event->forceDelete();
            
            Log::info('Evento eliminato definitivamente', ['event_id' => $id, 'title' => $event->title]);
            
            return redirect()->back()
                ->with('success', 'Evento eliminato definitivamente!');
                
        } catch (\Exception $e) {
            Log::error('Errore eliminazione definitiva evento', ['event_id' => $id, 'error' => $e->getMessage()]);
            return redirect()->back()
                ->with('error', 'Errore nell\'eliminazione definitiva: ' . $e->getMessage());
        }
    }
    
    /**
     * Svuota tutto il cestino
     */
    public function emptyTrash()
    {
        try {
            $deletedEvents = Event::onlyTrashed()->get();
            $count = $deletedEvents->count();
            
            foreach ($deletedEvents as $event) {
                // Elimina immagine evento se esiste
                $metadata = $event->metadata ?? [];
                if (isset($metadata['image_file'])) {
                    $imagePath = public_path('images/events/' . $metadata['image_file']);
                    if (File::exists($imagePath)) {
                        File::delete($imagePath);
                    }
                }
                
                // Elimina immagine poster se esiste
                if ($event->poster && $event->poster->image_path) {
                    $posterImagePath = public_path('images/events/' . $event->poster->image_path);
                    if (File::exists($posterImagePath)) {
                        File::delete($posterImagePath);
                    }
                    $event->poster->delete();
                }
                
                $event->forceDelete();
            }
            
            Log::info('Cestino svuotato', ['eventi_eliminati' => $count]);
            
            return redirect()->back()
                ->with('success', 'Cestino svuotato completamente! ' . $count . ' eventi eliminati.');
                
        } catch (\Exception $e) {
            Log::error('Errore svuotamento cestino', ['error' => $e->getMessage()]);
            return redirect()->back()
                ->with('error', 'Errore nello svuotamento cestino: ' . $e->getMessage());
        }
    }
    
    /**
     * Controlla lo stato degli eventi
     */
    public function checkEventsStatus()
    {
        try {
            $today = Carbon::today();
            
            $events = Event::all();
            $published = $events->where('status', 'pubblicato')->count();
            $draft = $events->where('status', 'bozza')->count();
            $upcoming = $events->where('status', 'in_arrivo')->count();
            $cancelled = $events->where('status', 'cancellato')->count();
            
            // Eventi pubblicati futuri
            $futureEvents = $events->filter(function($event) use ($today) {
                return $event->status === 'pubblicato' && 
                       $event->date && 
                       Carbon::parse($event->date) >= $today;
            })->count();
            
            // Eventi pubblicati passati
            $pastEvents = $events->filter(function($event) use ($today) {
                return $event->status === 'pubblicato' && 
                       $event->date && 
                       Carbon::parse($event->date) < $today;
            })->count();
            
            $withImages = $events->filter(function($event) {
                return !empty($event->metadata) && isset($event->metadata['image_file']);
            })->count();
            
            $detailed = $events->map(function($event) use ($today) {
                $isPast = false;
                $daysDiff = null;
                
                if ($event->date) {
                    $eventDate = Carbon::parse($event->date);
                    $isPast = $eventDate < $today;
                    $daysDiff = $today->diffInDays($eventDate, false);
                }
                
                return [
                    'id' => $event->id,
                    'title' => $event->title,
                    'status' => $event->status,
                    'date' => $event->date ? $event->date->format('Y-m-d') : null,
                    'deleted_at' => $event->deleted_at,
                    'is_past' => $isPast,
                    'days_diff' => $daysDiff,
                    'has_image' => !empty($event->metadata) && isset($event->metadata['image_file']),
                    'image_file' => $event->metadata['image_file'] ?? null,
                    'image_url' => $event->image_url,
                    'poster_url' => $event->poster_url
                ];
            });
            
            return response()->json([
                'success' => true,
                'data' => [
                    'total' => $events->count(),
                    'pubblicato' => $published,
                    'pubblicato_futuri' => $futureEvents,
                    'pubblicato_passati' => $pastEvents,
                    'bozza' => $draft,
                    'in_arrivo' => $upcoming,
                    'cancellato' => $cancelled,
                    'with_images' => $withImages,
                    'events' => $detailed
                ]
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * API per ottenere eventi per la pagina pubblica
     */
    public function getPublicEvents()
    {
        try {
            $today = Carbon::today();
            
            $events = Event::with(['poster'])
                ->whereNull('deleted_at')
                ->whereIn('status', ['pubblicato', 'in_arrivo'])
                ->orderByRaw("
                    CASE 
                        WHEN status = 'in_arrivo' THEN 1
                        WHEN status = 'pubblicato' AND date >= ? THEN 2
                        WHEN status = 'pubblicato' AND date < ? THEN 3
                        ELSE 4
                    END
                ", [$today->format('Y-m-d'), $today->format('Y-m-d')])
                ->orderBy('date', 'asc')
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($event) use ($today) {
                    // Determina lo stato dell'evento per il frontend
                    $isPast = false;
                    $isFuture = false;
                    $isUpcomingManual = false;
                    
                    if ($event->date) {
                        $eventDate = Carbon::parse($event->date);
                        $isPast = $eventDate < $today;
                        $isFuture = $eventDate >= $today;
                    }
                    
                    if ($event->status === 'in_arrivo') {
                        $isUpcomingManual = true;
                    }
                    
                    // Calcola giorni rimanenti o passati
                    $daysDiff = null;
                    if ($event->date) {
                        $daysDiff = $today->diffInDays(Carbon::parse($event->date), false);
                    }
                    
                    return [
                        'id' => $event->id,
                        'title' => $event->title,
                        'description' => $event->description,
                        'date' => $event->date ? $event->date->format('Y-m-d') : null,
                        'time' => $event->time,
                        'location' => $event->location,
                        'type' => $event->type,
                        'type_label' => $this->getTypeLabel($event->type),
                        'max_attendees' => $event->max_attendees,
                        'price' => $event->price,
                        'status' => $event->status,
                        'status_label' => $this->getStatusLabel($event->status),
                        'is_featured' => $event->is_featured,
                        'is_past' => $isPast,
                        'is_future' => $isFuture,
                        'is_upcoming_manual' => $isUpcomingManual,
                        'days_diff' => $daysDiff,
                        'poster_id' => $event->poster_id,
                        'created_at' => $event->created_at,
                        'updated_at' => $event->updated_at,
                        'image_url' => $event->image_url,
                        'poster_url' => $event->poster_url,
                        'metadata' => $event->metadata,
                    ];
                });
            
            return response()->json([
                'success' => true,
                'data' => $events
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Errore nel recupero degli eventi pubblici'
            ], 500);
        }
    }
    
    /**
     * Salva impostazioni
     */
    public function saveSettings(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'siteName' => 'required|string|max:100',
                'adminEmail' => 'required|email',
                'timezone' => 'required|string',
                'itemsPerPage' => 'required|integer|min:5|max:100',
            ]);
            
            if ($validator->fails()) {
                return redirect()->back()
                    ->withErrors($validator)
                    ->withInput()
                    ->with('error', 'Errore di validazione delle impostazioni');
            }
            
            // Salva in cache
            Cache::put('site_name', $request->siteName, now()->addDays(30));
            Cache::put('admin_email', $request->adminEmail, now()->addDays(30));
            Cache::put('timezone', $request->timezone, now()->addDays(30));
            Cache::put('items_per_page', $request->itemsPerPage, now()->addDays(30));
            
            Log::info('Impostazioni aggiornate', [
                'site_name' => $request->siteName,
                'admin_email' => $request->adminEmail,
                'timezone' => $request->timezone,
                'items_per_page' => $request->itemsPerPage
            ]);
            
            return redirect()->back()
                ->with('success', 'Impostazioni salvate con successo!');
                
        } catch (\Exception $e) {
            Log::error('Errore salvataggio impostazioni', ['error' => $e->getMessage()]);
            return redirect()->back()
                ->with('error', 'Errore nel salvataggio delle impostazioni: ' . $e->getMessage());
        }
    }
    
    /**
     * Aggiorna profilo admin
     */
    public function updateProfile(Request $request)
    {
        try {
            $user = Auth::user();
            
            $validator = Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'email' => 'required|email|unique:users,email,' . $user->id,
                'currentPassword' => 'nullable|string|min:8',
                'newPassword' => 'nullable|string|min:8|confirmed',
            ]);
            
            if ($validator->fails()) {
                return redirect()->back()
                    ->withErrors($validator)
                    ->withInput()
                    ->with('error', 'Errore di validazione del profilo');
            }
            
            // Aggiorna nome ed email
            $user->name = $request->name;
            $user->email = $request->email;
            
            // Se è stata fornita una nuova password
            if ($request->filled('currentPassword') && $request->filled('newPassword')) {
                // Verifica la password corrente
                if (!Hash::check($request->currentPassword, $user->password)) {
                    return redirect()->back()
                        ->with('error', 'La password corrente non è corretta')
                        ->withInput();
                }
                
                // Aggiorna la password
                $user->password = Hash::make($request->newPassword);
            }
            
            $user->save();
            
            Log::info('Profilo admin aggiornato', [
                'user_id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'password_updated' => $request->filled('newPassword')
            ]);
            
            return redirect()->back()
                ->with('success', 'Profilo aggiornato con successo!');
                
        } catch (\Exception $e) {
            Log::error('Errore aggiornamento profilo', ['error' => $e->getMessage()]);
            return redirect()->back()
                ->with('error', 'Errore nell\'aggiornamento del profilo: ' . $e->getMessage());
        }
    }
}