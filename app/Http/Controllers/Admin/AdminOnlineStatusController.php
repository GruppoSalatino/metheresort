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
     * Ottieni la lista degli admin online - VERSIONE CORRETTA
     */
    public function getOnlineAdmins(Request $request)
    {
        try {
            if (!Auth::guard('admin')->check()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Admin non autenticato',
                    'onlineAdmins' => []
                ], 401);
            }
            
            $currentAdmin = Auth::guard('admin')->user();
            $currentUserId = $currentAdmin->id;
            
            // Memorizza nella cache che l'admin corrente è online
            Cache::put('admin-online-' . $currentUserId, now(), now()->addMinutes(2));
            
            // Recupera tutti gli admin
            $admins = Admin::select('id', 'name', 'email', 'is_active', 'last_login_at', 'role', 'is_super_admin')
                ->get();
            
            $onlineAdmins = [];
            $offlineAdmins = [];
            $disconnectedAdmins = [];
            
            foreach ($admins as $admin) {
                $lastSeen = Cache::get('admin-online-' . $admin->id);
                
                // Se l'admin non è attivo, è SEMPRE disconnesso
                if (!$admin->is_active) {
                    $disconnectedAdmins[] = $admin->id;
                    continue;
                }
                
                // Se non c'è cache o è scaduta da più di 5 minuti, è disconnesso
                if (!$lastSeen || now()->diffInMinutes($lastSeen) > 5) {
                    $disconnectedAdmins[] = $admin->id;
                    continue;
                }
                
                // Se visto negli ultimi 2 minuti, è online
                if (now()->diffInSeconds($lastSeen) < 120) {
                    $onlineAdmins[] = $admin->id;
                } else {
                    // Se visto tra 2 e 5 minuti fa, è offline (ma ancora loggato)
                    $offlineAdmins[] = $admin->id;
                }
            }
            
            // DEBUG: Log dettagliato
            Log::info('Stato admin aggiornato - VERSIONE MIGLIORATA', [
                'total_admins' => $admins->count(),
                'online_admins' => count($onlineAdmins),
                'offline_admins' => count($offlineAdmins),
                'disconnected_admins' => count($disconnectedAdmins),
                'disconnected_details' => $disconnectedAdmins,
                'current_user_id' => $currentUserId,
                'current_user_online' => in_array($currentUserId, $onlineAdmins)
            ]);
            
            return response()->json([
                'success' => true,
                'onlineAdmins' => $onlineAdmins,
                'offlineAdmins' => $offlineAdmins,
                'disconnectedAdmins' => $disconnectedAdmins,
                'currentUserId' => $currentUserId,
                'isOnline' => in_array($currentUserId, $onlineAdmins),
                'totalAdmins' => $admins->count(),
                'activeAdmins' => $admins->where('is_active', true)->count(),
                'inactiveAdmins' => $admins->where('is_active', false)->count(),
                'timestamp' => now()->toISOString(),
                'debug_info' => [
                    'online_count' => count($onlineAdmins),
                    'offline_count' => count($offlineAdmins),
                    'disconnected_count' => count($disconnectedAdmins),
                    'cache_ttl_online_minutes' => 2,
                    'cache_ttl_disconnected_minutes' => 5
                ]
            ]);
            
        } catch (\Exception $e) {
            Log::error('AdminOnlineStatus: errore in getOnlineAdmins', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Errore temporaneo del server',
                'onlineAdmins' => [],
                'offlineAdmins' => [],
                'disconnectedAdmins' => [],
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
                    'message' => 'Admin non autenticato',
                    'authenticated' => false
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
                // Memorizza l'ultima attività nella cache (2 minuti)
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
                'cache_key' => 'admin-online-' . $userId,
                'authenticated' => true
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