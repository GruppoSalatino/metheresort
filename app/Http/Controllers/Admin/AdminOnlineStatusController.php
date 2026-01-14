<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class AdminOnlineStatusController extends Controller
{
    /**
     * Ottieni la lista degli admin online
     */
    public function getOnlineAdmins(Request $request)
    {
        try {
            // Usa la guardia 'admin'
            if (!Auth::guard('admin')->check()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Admin non autenticato',
                    'onlineAdmins' => []
                ], 401);
            }
            
            $currentAdmin = Auth::guard('admin')->user();
            $currentUserId = $currentAdmin->id;
            
            // IMPORTANTE: Verifica se l'admin è ancora attivo
            if (!$currentAdmin->is_active) {
                Auth::guard('admin')->logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();
                
                return response()->json([
                    'success' => false,
                    'message' => 'Account disattivato',
                    'onlineAdmins' => []
                ], 401);
            }
            
            // Log solo in modalità debug
            if (config('app.debug')) {
                Log::debug('AdminOnlineStatus: getOnlineAdmins chiamata', [
                    'user_id' => $currentUserId,
                    'user_name' => $currentAdmin->name,
                    'ip' => $request->ip()
                ]);
            }
            
            // IMPORTANTE: Memorizza nella cache che l'admin corrente è online
            // TTL ridotto a 90 secondi (1.5 minuti) invece di 3-5 minuti
            Cache::put('admin-online-' . $currentUserId, now(), now()->addSeconds(90));
            
            // Recupera tutti gli admin dalla tabella admins
            $admins = Admin::select('id', 'name', 'email', 'is_active', 'last_login_at', 'role', 'is_super_admin')
                ->get();
            
            $onlineAdmins = [];
            $onlineDetails = [];
            
            foreach ($admins as $admin) {
                $lastSeen = Cache::get('admin-online-' . $admin->id);
                
                // IMPORTANTE: Considera online solo se visto negli ultimi 60 secondi
                // (ridotto da 120 secondi)
                if ($lastSeen && now()->diffInSeconds($lastSeen) < 60) {
                    $onlineAdmins[] = $admin->id;
                    $onlineDetails[$admin->id] = [
                        'name' => $admin->name,
                        'last_seen' => $lastSeen->toISOString(),
                        'seconds_ago' => now()->diffInSeconds($lastSeen),
                        'is_active' => $admin->is_active
                    ];
                } else {
                    // Se l'admin non è online da più di 60 secondi, pulisci la cache
                    Cache::forget('admin-online-' . $admin->id);
                }
            }
            
            // Se nessuno è online, aggiungi l'admin corrente
            if (empty($onlineAdmins) && $currentUserId) {
                $onlineAdmins[] = $currentUserId;
                Cache::put('admin-online-' . $currentUserId, now(), now()->addSeconds(90));
            }
            
            return response()->json([
                'success' => true,
                'onlineAdmins' => $onlineAdmins,
                'onlineDetails' => $onlineDetails,
                'currentUserId' => $currentUserId,
                'isOnline' => in_array($currentUserId, $onlineAdmins),
                'totalAdmins' => $admins->count(),
                'activeAdmins' => $admins->where('is_active', true)->count(),
                'inactiveAdmins' => $admins->where('is_active', false)->count(),
                'timestamp' => now()->toISOString(),
                'cache_info' => [
                    'driver' => config('cache.default'),
                    'online_count' => count($onlineAdmins),
                    'ttl_seconds' => 60,
                    'description' => 'Un admin è considerato online solo se attivo negli ultimi 60 secondi'
                ]
            ]);
            
        } catch (\Exception $e) {
            Log::error('AdminOnlineStatus: errore in getOnlineAdmins', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'user_id' => Auth::guard('admin')->check() ? Auth::guard('admin')->id() : null
            ]);
            
            // Fallback: ritorna solo l'admin corrente se autenticato
            $currentUserId = Auth::guard('admin')->check() ? Auth::guard('admin')->id() : null;
            
            return response()->json([
                'success' => false,
                'message' => 'Errore temporaneo del server',
                'onlineAdmins' => $currentUserId ? [$currentUserId] : [],
                'currentUserId' => $currentUserId,
                'isOnline' => true,
                'timestamp' => now()->toISOString()
            ]);
        }
    }
    
    /**
     * Heartbeat per mantenere lo stato online
     */
    public function heartbeat(Request $request)
    {
        try {
            // Usa la guardia 'admin'
            if (!Auth::guard('admin')->check()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Admin non autenticato'
                ], 401);
            }
            
            $admin = Auth::guard('admin')->user();
            $userId = $admin->id;
            
            // Verifica se è una richiesta di exit (quando l'utente chiude la pagina)
            $isExitRequest = $request->has('exit') || 
                            $request->input('exit') === 'true' ||
                            $request->query('exit') === 'true';
            
            if ($isExitRequest) {
                // Quando l'utente esce, rimuovi IMMEDIATAMENTE dalla cache
                Cache::forget('admin-online-' . $userId);
                
                Log::info('AdminOnlineStatus: admin uscito dal pannello', [
                    'user_id' => $userId,
                    'user_name' => $admin->name,
                    'timestamp' => now()->toISOString(),
                    'ip' => $request->ip()
                ]);
            } else {
                // Memorizza l'ultima attività nella cache (90 secondi)
                Cache::put('admin-online-' . $userId, now(), now()->addSeconds(90));
                
                // Log solo in modalità debug per evitare spam
                if (config('app.debug')) {
                    Log::debug('AdminOnlineStatus: heartbeat ricevuto', [
                        'user_id' => $userId,
                        'user_name' => $admin->name,
                        'timestamp' => now()->toISOString(),
                        'is_exit' => false
                    ]);
                }
            }
            
            return response()->json([
                'success' => true,
                'message' => $isExitRequest ? 'Stato online rimosso' : 'Heartbeat ricevuto',
                'user_id' => $userId,
                'is_exit' => $isExitRequest,
                'timestamp' => now()->toISOString(),
                'cache_key' => 'admin-online-' . $userId,
                'cache_ttl' => $isExitRequest ? 'removed' : '90 seconds'
            ]);
            
        } catch (\Exception $e) {
            Log::error('AdminOnlineStatus: errore in heartbeat', [
                'error' => $e->getMessage(),
                'user_id' => Auth::guard('admin')->check() ? Auth::guard('admin')->id() : null
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Errore temporaneo del server'
            ], 500);
        }
    }
}