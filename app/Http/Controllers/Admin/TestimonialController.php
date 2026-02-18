<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class TestimonialController extends Controller
{
    /**
     * Display a listing of the testimonials for admin API (con filtri).
     */
    public function api(Request $request)
    {
        try {
            $query = Testimonial::query();
            
            // Filtro di ricerca per nome, paese o testo
            if ($request->has('search') && !empty($request->search)) {
                $search = $request->search;
                $query->where(function($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('country', 'like', "%{$search}%")
                      ->orWhere('text', 'like', "%{$search}%");
                });
            }
            
            // Filtro per paese specifico
            if ($request->has('country') && !empty($request->country)) {
                $query->where('country', 'like', "%{$request->country}%");
            }
            
            // Filtro per stato (attivo/inattivo)
            if ($request->has('status') && $request->status !== '') {
                // Converte la stringa "true"/"false" in boolean
                $isActive = filter_var($request->status, FILTER_VALIDATE_BOOLEAN);
                $query->where('is_active', $isActive);
            }
            
            // Log per debug
            Log::info('Query testimonianze:', [
                'sql' => $query->toSql(),
                'bindings' => $query->getBindings()
            ]);
            
            // Ordine e paginazione
            $testimonials = $query->orderBy('order', 'asc')
                ->orderBy('id', 'desc')
                ->paginate($request->get('per_page', 10));

            return response()->json([
                'success' => true,
                'data' => $testimonials
            ]);
        } catch (\Exception $e) {
            Log::error('Errore nel caricamento testimonianze: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nel caricamento delle testimonianze'
            ], 500);
        }
    }

    /**
     * Get trashed (deleted) testimonials.
     */
    public function trash(Request $request)
    {
        try {
            $query = Testimonial::onlyTrashed();
            
            // Filtro di ricerca per nome, paese o testo nel cestino
            if ($request->has('search') && !empty($request->search)) {
                $search = $request->search;
                $query->where(function($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('country', 'like', "%{$search}%")
                      ->orWhere('text', 'like', "%{$search}%");
                });
            }
            
            // Filtro per paese specifico nel cestino
            if ($request->has('country') && !empty($request->country)) {
                $query->where('country', 'like', "%{$request->country}%");
            }
            
            // Filtri data
            if ($request->has('date_from') && !empty($request->date_from)) {
                $query->whereDate('deleted_at', '>=', $request->date_from);
            }
            
            if ($request->has('date_to') && !empty($request->date_to)) {
                $query->whereDate('deleted_at', '<=', $request->date_to);
            }
            
            $trashed = $query->orderBy('deleted_at', 'desc')
                ->paginate($request->get('per_page', 10));

            return response()->json([
                'success' => true,
                'data' => $trashed
            ]);
        } catch (\Exception $e) {
            Log::error('Errore nel caricamento del cestino testimonianze: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nel caricamento del cestino'
            ], 500);
        }
    }

    /**
     * Get statistics for testimonials.
     */
    public function stats()
    {
        try {
            $stats = [
                'total' => Testimonial::count(),
                'active' => Testimonial::where('is_active', true)->count(),
                'inactive' => Testimonial::where('is_active', false)->count(),
                'trashed' => Testimonial::onlyTrashed()->count()
            ];

            return response()->json([
                'success' => true,
                'stats' => $stats
            ]);
        } catch (\Exception $e) {
            Log::error('Errore nel caricamento statistiche testimonianze: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nel caricamento delle statistiche'
            ], 500);
        }
    }

    /**
     * Store a newly created testimonial.
     */
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'country' => 'nullable|string|max:255',
                'text' => 'required|string',
                'order' => 'nullable|integer|min:0',
                'is_active' => 'boolean'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'errors' => $validator->errors()
                ], 422);
            }

            $data = $request->all();
            
            // Se order non è presente, imposta l'ultimo ordine + 1
            if (!isset($data['order']) || $data['order'] === '') {
                $lastOrder = Testimonial::max('order') ?? 0;
                $data['order'] = $lastOrder + 1;
            }

            $testimonial = Testimonial::create($data);

            return response()->json([
                'success' => true,
                'message' => 'Testimonianza creata con successo',
                'data' => $testimonial
            ]);
        } catch (\Exception $e) {
            Log::error('Errore creazione testimonianza: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nella creazione della testimonianza'
            ], 500);
        }
    }

    /**
     * Update the specified testimonial.
     */
    public function update(Request $request, $id)
    {
        try {
            $testimonial = Testimonial::findOrFail($id);

            $validator = Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'country' => 'nullable|string|max:255',
                'text' => 'required|string',
                'order' => 'nullable|integer|min:0',
                'is_active' => 'boolean'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'errors' => $validator->errors()
                ], 422);
            }

            $testimonial->update($request->all());

            return response()->json([
                'success' => true,
                'message' => 'Testimonianza aggiornata con successo',
                'data' => $testimonial
            ]);
        } catch (\Exception $e) {
            Log::error('Errore aggiornamento testimonianza: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nell\'aggiornamento della testimonianza'
            ], 500);
        }
    }

    /**
     * Soft delete the specified testimonial (sposta nel cestino).
     */
    public function destroy($id)
    {
        try {
            $testimonial = Testimonial::findOrFail($id);
            $testimonial->delete();

            return response()->json([
                'success' => true,
                'message' => 'Testimonianza spostata nel cestino'
            ]);
        } catch (\Exception $e) {
            Log::error('Errore eliminazione testimonianza: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nell\'eliminazione della testimonianza'
            ], 500);
        }
    }

    /**
     * Restore soft deleted testimonial.
     */
    public function restore($id)
    {
        try {
            $testimonial = Testimonial::onlyTrashed()->findOrFail($id);
            $testimonial->restore();

            return response()->json([
                'success' => true,
                'message' => 'Testimonianza ripristinata con successo'
            ]);
        } catch (\Exception $e) {
            Log::error('Errore ripristino testimonianza: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nel ripristino della testimonianza'
            ], 500);
        }
    }

    /**
     * Permanently delete testimonial.
     */
    public function forceDelete($id)
    {
        try {
            $testimonial = Testimonial::onlyTrashed()->findOrFail($id);
            $testimonial->forceDelete();

            return response()->json([
                'success' => true,
                'message' => 'Testimonianza eliminata definitivamente'
            ]);
        } catch (\Exception $e) {
            Log::error('Errore eliminazione definitiva testimonianza: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nell\'eliminazione definitiva'
            ], 500);
        }
    }

    /**
     * Empty trash (delete all trashed testimonials permanently).
     */
    public function emptyTrash()
    {
        try {
            $count = Testimonial::onlyTrashed()->count();
            Testimonial::onlyTrashed()->forceDelete();

            return response()->json([
                'success' => true,
                'message' => "Cestino svuotato! {$count} testimonianze eliminate definitivamente"
            ]);
        } catch (\Exception $e) {
            Log::error('Errore svuotamento cestino: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nello svuotamento del cestino'
            ], 500);
        }
    }

    /**
     * Toggle testimonial active status.
     */
    public function toggleStatus(Request $request, $id)
    {
        try {
            $testimonial = Testimonial::findOrFail($id);
            
            // Se is_active è fornito nella request, usalo, altrimenti inverti il corrente
            if ($request->has('is_active')) {
                $testimonial->is_active = $request->input('is_active');
            } else {
                $testimonial->is_active = !$testimonial->is_active;
            }
            
            $testimonial->save();

            return response()->json([
                'success' => true,
                'message' => 'Stato testimonianza aggiornato con successo',
                'data' => $testimonial
            ]);
        } catch (\Exception $e) {
            Log::error('Errore cambio stato testimonianza: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nel cambio di stato della testimonianza'
            ], 500);
        }
    }

    /**
     * Public API for frontend - returns ONLY active testimonials.
     */
    public function publicIndex()
    {
        try {
            // IMPORTANTE: Filtra SOLO quelle attive e NON eliminate
            $testimonials = Testimonial::where('is_active', true)
                ->orderBy('order', 'asc')
                ->orderBy('id', 'desc')
                ->get(['id', 'name', 'country', 'text', 'order']);

            return response()->json([
                'success' => true,
                'data' => $testimonials,
                'count' => $testimonials->count()
            ]);
        } catch (\Exception $e) {
            Log::error('Errore caricamento testimonianze pubbliche: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Errore nel caricamento delle testimonianze'
            ], 500);
        }
    }
}