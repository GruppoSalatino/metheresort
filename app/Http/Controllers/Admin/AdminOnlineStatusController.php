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
            
            Log::debug('AdminOnlineStatus: getOnlineAdmins chiamata', [
                'user_id' => $currentUserId,
                'user_name' => $currentAdmin->name,
                'ip' => $request->ip()
            ]);
            
            // Memorizza nella cache che l'admin corrente è online
            Cache::put('admin-online-' . $currentUserId, now(), now()->addMinutes(3)); // Ridotto a 3 minuti
            
            // Recupera tutti gli admin dalla tabella admins
            $admins = Admin::select('id', 'name', 'email', 'is_active', 'last_login_at', 'role', 'is_super_admin')
                ->get();
            
            $onlineAdmins = [];
            $onlineDetails = [];
            
            foreach ($admins as $admin) {
                $lastSeen = Cache::get('admin-online-' . $admin->id);
                
                // Considera online se visto negli ultimi 2 minuti (anziché 3)
                if ($lastSeen && now()->diffInSeconds($lastSeen) < 120) {
                    $onlineAdmins[] = $admin->id;
                    $onlineDetails[$admin->id] = [
                        'name' => $admin->name,
                        'last_seen' => $lastSeen->toISOString(),
                        'is_active' => $admin->is_active
                    ];
                }
            }
            
            // Se nessuno è online, aggiungi l'admin corrente
            if (empty($onlineAdmins) && $currentUserId) {
                $onlineAdmins[] = $currentUserId;
                Cache::put('admin-online-' . $currentUserId, now(), now()->addMinutes(3));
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
                    'current_user_cache_key' => 'admin-online-' . $currentUserId,
                    'current_user_cache_exists' => Cache::has('admin-online-' . $currentUserId)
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
            $isExitRequest = $request->has('exit') || $request->input('exit') === 'true';
            
            if ($isExitRequest) {
                // Quando l'utente esce, rimuovi immediatamente dalla cache
                Cache::forget('admin-online-' . $userId);
                Log::info('AdminOnlineStatus: admin uscito dal pannello', [
                    'user_id' => $userId,
                    'user_name' => $admin->name,
                    'timestamp' => now()->toISOString()
                ]);
            } else {
                // Memorizza l'ultima attività nella cache (2 minuti anziché 5)
                Cache::put('admin-online-' . $userId, now(), now()->addMinutes(2));
                
                Log::debug('AdminOnlineStatus: heartbeat ricevuto', [
                    'user_id' => $userId,
                    'user_name' => $admin->name,
                    'timestamp' => now()->toISOString(),
                    'is_exit' => false
                ]);
            }
            
            return response()->json([
                'success' => true,
                'message' => $isExitRequest ? 'Stato online rimosso' : 'Heartbeat ricevuto',
                'user_id' => $userId,
                'is_exit' => $isExitRequest,
                'timestamp' => now()->toISOString(),
                'cache_key' => 'admin-online-' . $userId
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