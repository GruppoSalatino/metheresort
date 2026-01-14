<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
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
            Log::info('API getOnlineAdmins chiamata', [
                'user_id' => $request->user() ? $request->user()->id : null,
                'is_admin' => $request->user() ? $request->user()->is_admin : false,
                'ip' => $request->ip()
            ]);
            
            // Per sicurezza, controlla che l'utente sia admin
            if (!$request->user() || !$request->user()->is_admin) {
                return response()->json([
                    'success' => false,
                    'message' => 'Accesso non autorizzato',
                    'onlineAdmins' => []
                ], 403);
            }
            
            // Per ora, ritorna solo l'admin corrente come online
            $currentUserId = $request->user()->id;
            
            // Memorizza nella cache che l'admin corrente è online
            Cache::put('user-online-' . $currentUserId, now(), now()->addMinutes(5));
            
            // Recupera tutti gli admin
            $admins = User::where('is_admin', true)
                ->select('id', 'name', 'email', 'is_active')
                ->get();
            
            $onlineAdmins = [];
            
            foreach ($admins as $admin) {
                $lastSeen = Cache::get('user-online-' . $admin->id);
                
                // Considera online se visto negli ultimi 3 minuti
                if ($lastSeen && now()->diffInSeconds($lastSeen) < 180) {
                    $onlineAdmins[] = $admin->id;
                }
            }
            
            // Se nessuno è online, aggiungi l'admin corrente
            if (empty($onlineAdmins) && $currentUserId) {
                $onlineAdmins[] = $currentUserId;
                Cache::put('user-online-' . $currentUserId, now(), now()->addMinutes(5));
            }
            
            Log::info('Online admins trovati', [
                'onlineAdmins' => $onlineAdmins,
                'current_user_id' => $currentUserId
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
            Log::error('Errore in getOnlineAdmins', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            
            // Fallback: ritorna solo l'admin corrente
            $currentUserId = $request->user() ? $request->user()->id : null;
            
            return response()->json([
                'success' => false,
                'message' => 'Errore nel recupero dello stato online: ' . $e->getMessage(),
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
            if (!$request->user() || !$request->user()->is_admin) {
                return response()->json([
                    'success' => false,
                    'message' => 'Accesso non autorizzato'
                ], 403);
            }
            
            $userId = $request->user()->id;
            
            // Memorizza l'ultima attività
            Cache::put('user-online-' . $userId, now(), now()->addMinutes(5));
            
            return response()->json([
                'success' => true,
                'message' => 'Heartbeat ricevuto',
                'user_id' => $userId,
                'timestamp' => now()->toISOString()
            ]);
        } catch (\Exception $e) {
            Log::error('Errore in heartbeat', [
                'error' => $e->getMessage(),
                'user_id' => $request->user() ? $request->user()->id : null
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Errore heartbeat'
            ], 500);
        }
    }
    
    /**
     * Versione semplificata per debug
     */
    public function simpleStatus(Request $request)
    {
        $currentUserId = $request->user() ? $request->user()->id : null;
        
        return response()->json([
            'success' => true,
            'onlineAdmins' => $currentUserId ? [$currentUserId] : [],
            'currentUserId' => $currentUserId,
            'isOnline' => true,
            'timestamp' => now()->toISOString(),
            'debug' => [
                'authenticated' => (bool) $request->user(),
                'is_admin' => $request->user() ? $request->user()->is_admin : false
            ]
        ]);
    }
}