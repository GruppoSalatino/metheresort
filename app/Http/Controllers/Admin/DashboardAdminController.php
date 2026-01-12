<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Event;
use App\Models\EventPoster;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class DashboardAdminController extends Controller
{
    public function index()
    {
        $users = User::select('id', 'name', 'email', 'is_admin', 'created_at', 'updated_at')
            ->orderBy('created_at', 'desc')
            ->get();
        
        $events = Event::with(['poster', 'creator', 'updater'])
            ->whereNull('deleted_at')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($event) {
                return [
                    'id' => $event->id,
                    'title' => $event->title,
                    'description' => $event->description,
                    'date' => $event->date->toDateString(),
                    'formatted_date' => $event->formatted_date,
                    'time' => $event->time,
                    'formatted_time' => $event->formatted_time,
                    'location' => $event->location,
                    'type' => $event->type,
                    'type_label' => $event->type_label,
                    'max_attendees' => $event->max_attendees,
                    'price' => $event->price,
                    'formatted_price' => $event->formatted_price,
                    'poster_id' => $event->poster_id,
                    'status' => $event->status,
                    'status_label' => $event->status_label,
                    'is_featured' => (bool) $event->is_featured,
                    'is_past' => $event->is_past,
                    'is_upcoming' => $event->is_upcoming,
                    'metadata' => $event->metadata ?? [],
                    'image_url' => $event->image_url,
                    'poster_url' => $event->poster_url,
                    'published_at' => $event->published_at ? $event->published_at->toDateTimeString() : null,
                    'created_by' => $event->created_by,
                    'updated_by' => $event->updated_by,
                    'created_at' => $event->created_at->toDateTimeString(),
                    'updated_at' => $event->updated_at->toDateTimeString(),
                    'poster' => $event->poster ? [
                        'id' => $event->poster->id,
                        'title' => $event->poster->title,
                        'description' => $event->poster->description,
                        'image_path' => $event->poster->image_path,
                        'image_url' => $event->poster->image_url,
                        'status' => $event->poster->status,
                        'created_at' => $event->poster->created_at->toDateTimeString(),
                        'updated_at' => $event->poster->updated_at->toDateTimeString(),
                    ] : null,
                    'creator' => $event->creator ? [
                        'id' => $event->creator->id,
                        'name' => $event->creator->name,
                        'email' => $event->creator->email,
                    ] : null,
                    'updater' => $event->updater ? [
                        'id' => $event->updater->id,
                        'name' => $event->updater->name,
                        'email' => $event->updater->email,
                    ] : null,
                ];
            });
        
        $deletedEvents = Event::onlyTrashed()
            ->with(['poster', 'creator', 'updater'])
            ->orderBy('deleted_at', 'desc')
            ->get()
            ->map(function ($event) {
                return [
                    'id' => $event->id,
                    'title' => $event->title,
                    'description' => $event->description,
                    'date' => $event->date->toDateString(),
                    'time' => $event->time,
                    'location' => $event->location,
                    'type' => $event->type,
                    'type_label' => $event->type_label,
                    'metadata' => $event->metadata ?? [],
                    'image_url' => $event->image_url,
                    'poster_url' => $event->poster_url,
                    'status' => $event->status,
                    'status_label' => $event->status_label,
                    'deleted_at' => $event->deleted_at->toDateTimeString(),
                ];
            });
        
        $posters = EventPoster::active()
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($poster) {
                return [
                    'id' => $poster->id,
                    'title' => $poster->title,
                    'description' => $poster->description,
                    'image_path' => $poster->image_path,
                    'image_url' => $poster->image_url,
                    'status' => $poster->status,
                    'metadata' => $poster->metadata ?? [],
                    'created_at' => $poster->created_at->toDateTimeString(),
                    'updated_at' => $poster->updated_at->toDateTimeString(),
                ];
            });
        
        $settings = [
            'site_name' => Cache::get('site_name', config('app.name', 'Admin Panel')),
            'admin_email' => Cache::get('admin_email', auth()->user()->email),
            'timezone' => Cache::get('timezone', config('app.timezone', 'UTC')),
            'items_per_page' => Cache::get('items_per_page', 10),
        ];
        
        $eventTypes = [
            'concerto' => 'Concerto',
            'matrimonio' => 'Matrimonio',
            'degustazione' => 'Degustazione',
            'conferenza' => 'Conferenza',
            'workshop' => 'Workshop',
            'festa' => 'Festa',
            'altro' => 'Altro'
        ];
        
        $eventStatuses = [
            'draft' => 'Bozza',
            'published' => 'Pubblicato',
            'cancelled' => 'Cancellato',
            'completed' => 'Completato'
        ];
        
        return Inertia::render('Admin/DashboardAdmin', [
            'users' => $users,
            'events' => $events,
            'deletedEvents' => $deletedEvents,
            'posters' => $posters,
            'eventTypes' => $eventTypes,
            'eventStatuses' => $eventStatuses,
            'settings' => $settings,
            'auth' => [
                'user' => [
                    'id' => auth()->id(),
                    'name' => auth()->user()->name,
                    'email' => auth()->user()->email,
                    'is_admin' => auth()->user()->is_admin,
                ]
            ]
        ]);
    }
    
    /**
     * Crea nuovo evento - VERSIONE CORRETTA
     */
    public function storeEvent(Request $request)
    {
        Log::info('=== STORE EVENT REQUEST ===');
        Log::info('All request data:', $request->all());
        
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date' => 'required|date',
            'time' => 'required|date_format:H:i',
            'location' => 'required|string|max:255',
            'type' => 'required|in:concerto,matrimonio,degustazione,conferenza,workshop,festa,altro',
            'max_attendees' => 'nullable|integer|min:1',
            'price' => 'nullable|numeric|min:0|max:999999.99',
            'poster_id' => 'nullable|exists:event_posters,id',
            'status' => 'required|in:draft,published,cancelled,completed',
            'is_featured' => 'sometimes|boolean',
            'create_poster' => 'sometimes|boolean',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ], [
            'poster_id.exists' => 'La locandina selezionata non esiste nel database.',
            'price.max' => 'Il prezzo non può superare 999999.99',
            'image.max' => 'L\'immagine non può superare 5MB',
        ]);
        
        if ($validator->fails()) {
            Log::error('Validazione fallita:', $validator->errors()->toArray());
            return redirect()->back()
                ->withErrors($validator)
                ->withInput()
                ->with('error', 'Errore di validazione dei dati');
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
            if ($data['status'] === 'published') {
                $data['published_at'] = now();
            }
            
            // Gestione immagine - CORRETTA SENZA DATA
            if ($request->hasFile('image')) {
                $imageFile = $request->file('image');
                
                // Usa il nome originale SENZA aggiungere la data
                $originalName = pathinfo($imageFile->getClientOriginalName(), PATHINFO_FILENAME);
                $extension = $imageFile->getClientOriginalExtension();
                
                // Pulisci il nome e aggiungi solo un ID univoco
                $slug = Str::slug($originalName);
                $uniqueId = uniqid();
                $fileName = "{$slug}-{$uniqueId}.{$extension}";
                
                Log::info('Nome file generato:', [
                    'original' => $imageFile->getClientOriginalName(),
                    'generated' => $fileName,
                    'slug' => $slug,
                    'unique_id' => $uniqueId
                ]);
                
                // Assicurati che la cartella esista
                $imagesPath = public_path('images/events');
                if (!File::exists($imagesPath)) {
                    File::makeDirectory($imagesPath, 0755, true);
                }
                
                // Salva immagine
                $imageFile->move($imagesPath, $fileName);
                
                if (!File::exists($imagesPath . '/' . $fileName)) {
                    throw new \Exception("Impossibile salvare il file: {$fileName}");
                }
                
                // Salva metadata con nome corretto
                $data['metadata'] = [
                    'image_file' => $fileName,
                    'original_name' => $imageFile->getClientOriginalName(),
                    'uploaded_at' => now()->toISOString(),
                    'uploaded_by' => Auth::id(),
                ];
                
                Log::info('Immagine salvata correttamente:', [
                    'file_name' => $fileName,
                    'public_url' => asset('images/events/' . $fileName)
                ]);
                
                // Se richiesto, crea poster
                if ($request->boolean('create_poster', false)) {
                    $poster = EventPoster::create([
                        'title' => $data['title'],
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
                }
            } else {
                $data['metadata'] = [];
            }
            
            // Crea evento
            $event = Event::create($data);
            
            // Aggiorna poster se creato automaticamente
            if (isset($poster)) {
                $poster->metadata = array_merge($poster->metadata ?? [], ['event_id' => $event->id]);
                $poster->save();
            }
            
            return redirect()->back()
                ->with('success', 'Evento creato con successo!')
                ->with('event_id', $event->id);
            
        } catch (\Exception $e) {
            Log::error('Errore nella creazione evento:', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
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
                            Log::info('File rinominato:', [
                                'old' => $oldFileName,
                                'new' => $newFileName,
                                'event_id' => $event->id
                            ]);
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
    public function updateEvent(Request $request, $id)
    {
        Log::info('=== UPDATE EVENT REQUEST ===', ['event_id' => $id]);
        
        $event = Event::findOrFail($id);
        
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date' => 'required|date',
            'time' => 'required|date_format:H:i',
            'location' => 'required|string|max:255',
            'type' => 'required|in:concerto,matrimonio,degustazione,conferenza,workshop,festa,altro',
            'max_attendees' => 'nullable|integer|min:1',
            'price' => 'nullable|numeric|min:0|max:999999.99',
            'poster_id' => 'nullable|exists:event_posters,id',
            'status' => 'required|in:draft,published,cancelled,completed',
            'is_featured' => 'sometimes|boolean',
            'create_poster' => 'sometimes|boolean',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);
        
        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput();
        }
        
        try {
            $data = $request->only([
                'title', 'description', 'date', 'time', 'location',
                'type', 'status'
            ]);
            
            $data['max_attendees'] = $request->filled('max_attendees') ? (int) $request->max_attendees : 100;
            $data['price'] = $request->filled('price') ? (float) $request->price : 0.00;
            $data['poster_id'] = $request->filled('poster_id') && $request->poster_id !== '' ? (int) $request->poster_id : null;
            $data['is_featured'] = $request->boolean('is_featured', $event->is_featured);
            $data['updated_by'] = Auth::id();
            
            // Gestione published_at
            if ($data['status'] === 'published' && $event->status !== 'published') {
                $data['published_at'] = now();
            } elseif ($data['status'] !== 'published') {
                $data['published_at'] = null;
            }
            
            // Gestione immagine
            if ($request->hasFile('image')) {
                    $imageFile = $request->file('image');
                    
                    // Usa il nome originale con timestamp
                    $originalName = pathinfo($imageFile->getClientOriginalName(), PATHINFO_FILENAME);
                    $extension = $imageFile->getClientOriginalExtension();
                    $timestamp = now()->timestamp;
                    $slug = Str::slug($originalName);
                    $fileName = "{$slug}-{$timestamp}.{$extension}";
                    
                    // Elimina vecchia immagine se esiste
                    $oldMetadata = $event->metadata ?? [];
                    if (isset($oldMetadata['image_file'])) {
                        $oldPath = public_path('images/events/' . $oldMetadata['image_file']);
                        if (File::exists($oldPath)) {
                            File::delete($oldPath);
                            Log::info('Vecchia immagine eliminata:', ['path' => $oldPath]);
                        }
                    }
                
                // Assicurati che la cartella esista
                $imagesPath = public_path('images/events');
                if (!File::exists($imagesPath)) {
                    File::makeDirectory($imagesPath, 0755, true);
                }
                
                // Salva nuova immagine
                $imageFile->move($imagesPath, $fileName);
                
                // Aggiorna metadata
                $data['metadata'] = array_merge($oldMetadata, [
                    'image_file' => $fileName,
                    'original_name' => $imageFile->getClientOriginalName(),
                    'uploaded_at' => now()->toISOString(),
                    'uploaded_by' => Auth::id(),
                    'updated_at' => now()->toISOString(),
                ]);
                
                // Se richiesto, crea poster
                if ($request->boolean('create_poster', false)) {
                    $poster = EventPoster::create([
                        'title' => $data['title'],
                        'description' => $data['description'],
                        'image_path' => $fileName,
                        'status' => 'active',
                        'metadata' => [
                            'event_id' => $event->id,
                            'auto_created' => true,
                            'created_by' => Auth::id(),
                            'image_file' => $fileName,
                            'original_name' => $imageFile->getClientOriginalName(),
                        ]
                    ]);
                    $data['poster_id'] = $poster->id;
                }
            } else {
                // Mantieni i metadata esistenti se non c'è nuova immagine
                $data['metadata'] = $event->metadata;
            }
            
            $event->update($data);
            
            Log::info('Evento aggiornato:', ['event_id' => $event->id]);
            return redirect()->back()->with('success', 'Evento aggiornato con successo!');
            
        } catch (\Exception $e) {
            Log::error('Errore nell\'aggiornamento evento:', [
                'event_id' => $id,
                'error' => $e->getMessage()
            ]);
            
            return redirect()->back()
                ->with('error', 'Errore nell\'aggiornamento: ' . $e->getMessage())
                ->withInput();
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
            
            Log::info('Evento spostato nel cestino:', [
                'event_id' => $event->id,
                'title' => $event->title,
                'deleted_by' => Auth::id()
            ]);
            
            return redirect()->back()
                ->with('success', 'Evento spostato nel cestino!');
                
        } catch (\Exception $e) {
            Log::error('Errore nell\'eliminazione evento:', [
                'event_id' => $id,
                'error' => $e->getMessage()
            ]);
            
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
            
            Log::info('Evento ripristinato:', [
                'event_id' => $event->id,
                'title' => $event->title,
                'restored_by' => Auth::id()
            ]);
            
            return redirect()->back()
                ->with('success', 'Evento ripristinato dal cestino!');
                
        } catch (\Exception $e) {
            Log::error('Errore nel ripristino evento:', [
                'event_id' => $id,
                'error' => $e->getMessage()
            ]);
            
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
            
            Log::info('Eliminazione definitiva evento:', [
                'event_id' => $event->id,
                'title' => $event->title,
                'deleted_by' => Auth::id()
            ]);
            
            // Elimina immagine se esiste
            $metadata = $event->metadata ?? [];
            if (isset($metadata['image_file'])) {
                $imagePath = public_path('images/events/' . $metadata['image_file']);
                if (File::exists($imagePath)) {
                    File::delete($imagePath);
                    Log::info('Immagine evento eliminata:', ['path' => $imagePath]);
                }
            }
            
            // Se esiste un poster associato, elimina anche la sua immagine
            if ($event->poster && $event->poster->image_path) {
                $posterImagePath = public_path('images/events/' . $event->poster->image_path);
                if (File::exists($posterImagePath)) {
                    File::delete($posterImagePath);
                    Log::info('Immagine poster eliminata:', ['path' => $posterImagePath]);
                }
                // Elimina il poster stesso
                $event->poster->delete();
            }
            
            $event->forceDelete();
            
            return redirect()->back()
                ->with('success', 'Evento eliminato definitivamente!');
                
        } catch (\Exception $e) {
            Log::error('Errore nell\'eliminazione definitiva:', [
                'event_id' => $id,
                'error' => $e->getMessage()
            ]);
            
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
            
            Log::info('Cestino svuotato:', [
                'events_count' => $count,
                'emptied_by' => Auth::id()
            ]);
            
            return redirect()->back()
                ->with('success', 'Cestino svuotato completamente! ' . $count . ' eventi eliminati.');
                
        } catch (\Exception $e) {
            Log::error('Errore nello svuotamento cestino:', [
                'error' => $e->getMessage()
            ]);
            
            return redirect()->back()
                ->with('error', 'Errore nello svuotamento cestino: ' . $e->getMessage());
        }
    }
}