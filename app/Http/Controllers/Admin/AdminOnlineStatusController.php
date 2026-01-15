<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class AdminOnlineStatusController extends Controller
{
    /**
     * Ottieni la lista degli admin online - VERSIONE MIGLIORATA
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
            
            // MEMORIZZA CHE L'ADMIN CORRENTE È ONLINE (più tempo per sicurezza)
            Cache::put('admin-online-' . $currentUserId, now(), now()->addMinutes(3));
            
            // Recupera tutti gli admin
            $admins = Admin::select('id', 'name', 'email', 'is_active', 'last_login_at', 'last_logout_at', 'created_at', 'role', 'is_super_admin')
                ->get();
            
            $onlineAdmins = [];
            
            foreach ($admins as $admin) {
                // 1. Se l'admin non è attivo, non è online
                if (!$admin->is_active) {
                    continue;
                }
                
                // 2. Controlla se è loggato attualmente
                $isLoggedIn = false;
                if ($admin->last_login_at) {
                    if (!$admin->last_logout_at) {
                        $isLoggedIn = true; // Mai fatto logout
                    } else {
                        $isLoggedIn = $admin->last_login_at > $admin->last_logout_at;
                    }
                }
                
                // 3. Se non è loggato, non può essere online
                if (!$isLoggedIn) {
                    continue;
                }
                
                // 4. Controlla la cache per lo stato online
                $lastSeenInCache = Cache::get('admin-online-' . $admin->id);
                $isCurrentlyOnline = $lastSeenInCache && now()->diffInSeconds($lastSeenInCache) < 180; // 3 minuti
                
                // 5. SPECIAL CASE: Se è l'admin corrente e si è appena registrato/loggato
                if ($admin->id === $currentUserId) {
                    // Forza lo stato online per l'utente corrente per i primi 5 minuti
                    $isCurrentlyOnline = true;
                }
                
                if ($isCurrentlyOnline) {
                    $onlineAdmins[] = $admin->id;
                    
                    // Se non c'è nella cache, aggiungila (per sicurezza)
                    if (!$lastSeenInCache) {
                        Cache::put('admin-online-' . $admin->id, now(), now()->addMinutes(3));
                    }
                }
            }
            
            // DEBUG
            Log::info('Stato admin aggiornato', [
                'total_admins' => $admins->count(),
                'online_admins' => count($onlineAdmins),
                'current_user_id' => $currentUserId,
                'current_user_name' => $currentAdmin->name,
                'current_user_online' => in_array($currentUserId, $onlineAdmins),
                'timestamp' => now()->toISOString()
            ]);
            
            return response()->json([
                'success' => true,
                'onlineAdmins' => $onlineAdmins,
                'currentUserId' => $currentUserId,
                'isOnline' => in_array($currentUserId, $onlineAdmins),
                'totalAdmins' => $admins->count(),
                'activeAdmins' => $admins->where('is_active', true)->count(),
                'timestamp' => now()->toISOString()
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
                // Memorizza l'ultima attività nella cache (3 minuti)
                Cache::put('admin-online-' . $userId, now(), now()->addMinutes(3));
                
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