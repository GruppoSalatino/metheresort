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
            $admins = Admin::select('id', 'name', 'email', 'is_active', 'last_login_at', 'last_logout_at', 'role', 'is_super_admin')
                ->get();
            
            $onlineAdmins = [];
            $offlineAdmins = [];
            $loggedOutAdmins = []; // Nuovo: chi ha fatto logout
            
            foreach ($admins as $admin) {
                // 1. Verifica se è attualmente loggato (last_login > last_logout)
                $isCurrentlyLoggedIn = false;
                if ($admin->last_login_at && (!$admin->last_logout_at || $admin->last_login_at > $admin->last_logout_at)) {
                    $isCurrentlyLoggedIn = true;
                }
                
                // 2. Verifica se è online nella cache (navigando attualmente)
                $lastSeenInCache = Cache::get('admin-online-' . $admin->id);
                $isCurrentlyOnline = $lastSeenInCache && now()->diffInSeconds($lastSeenInCache) < 120;
                
                if ($isCurrentlyLoggedIn && $isCurrentlyOnline && $admin->is_active) {
                    // Loggato E attualmente online nel pannello
                    $onlineAdmins[] = $admin->id;
                } else if ($isCurrentlyLoggedIn && $admin->is_active) {
                    // Loggato ma non online (sessione attiva ma non nel pannello)
                    $offlineAdmins[] = $admin->id;
                } else {
                    // Non loggato (ha fatto logout O account disattivato)
                    $loggedOutAdmins[] = $admin->id;
                }
            }
            
            // DEBUG
            Log::info('Stato admin aggiornato', [
                'total_admins' => $admins->count(),
                'online_admins' => count($onlineAdmins),
                'offline_admins' => count($offlineAdmins),
                'logged_out_admins' => count($loggedOutAdmins),
                'current_user_id' => $currentUserId,
                'current_user_online' => in_array($currentUserId, $onlineAdmins)
            ]);
            
            return response()->json([
                'success' => true,
                'onlineAdmins' => $onlineAdmins,
                'offlineAdmins' => $offlineAdmins,
                'loggedOutAdmins' => $loggedOutAdmins, // Nuovo campo
                'currentUserId' => $currentUserId,
                'isOnline' => in_array($currentUserId, $onlineAdmins),
                'totalAdmins' => $admins->count(),
                'activeAdmins' => $admins->where('is_active', true)->count(),
                'inactiveAdmins' => $admins->where('is_active', false)->count(),
                'timestamp' => now()->toISOString(),
                'debug_info' => [
                    'online_count' => count($onlineAdmins),
                    'offline_count' => count($offlineAdmins),
                    'logged_out_count' => count($loggedOutAdmins),
                    'cache_ttl_minutes' => 2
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
                'loggedOutAdmins' => [],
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