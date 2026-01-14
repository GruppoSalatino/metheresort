<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Auth;

class AdminOnlineStatusController extends Controller
{
    /**
     * Ottieni la lista degli admin online
     */
    public function getOnlineAdmins()
    {
        try {
            $admins = User::where('is_admin', true)
                ->select('id', 'name', 'email', 'is_active', 'last_login_at')
                ->get();
            
            $onlineAdmins = [];
            
            foreach ($admins as $admin) {
                $lastSeen = Cache::get('user-online-' . $admin->id);
                
                // Considera online se visto negli ultimi 3 minuti
                if ($lastSeen && now()->diffInSeconds($lastSeen) < 180) {
                    $onlineAdmins[] = $admin->id;
                }
            }
            
            return response()->json([
                'success' => true,
                'onlineAdmins' => $onlineAdmins,
                'totalAdmins' => $admins->count(),
                'activeAdmins' => $admins->where('is_active', true)->count(),
                'timestamp' => now()->toISOString()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Errore nel recupero dello stato online',
                'onlineAdmins' => [],
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Heartbeat per mantenere lo stato online
     */
    public function heartbeat(Request $request)
    {
        try {
            $userId = $request->user()->id;
            
            // Memorizza l'ultima attività
            Cache::put('user-online-' . $userId, now(), now()->addMinutes(5));
            
            // Memorizza anche l'ultima azione
            Cache::put('user-activity-' . $userId, [
                'action' => 'dashboard_heartbeat',
                'timestamp' => now()->toISOString(),
                'ip' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'route' => 'admin.heartbeat'
            ], now()->addMinutes(10));
            
            return response()->json([
                'success' => true,
                'message' => 'Heartbeat ricevuto',
                'timestamp' => now()->toISOString()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Errore heartbeat',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Stream SSE per aggiornamenti in tempo reale (opzionale)
     */
    public function streamOnlineStatus()
    {
        return response()->stream(function () {
            $lastCheck = now();
            
            while (true) {
                if (connection_aborted()) {
                    break;
                }
                
                $currentTime = now();
                
                // Controlla ogni 10 secondi se ci sono cambiamenti
                if ($currentTime->diffInSeconds($lastCheck) >= 10) {
                    $admins = User::where('is_admin', true)
                        ->select('id')
                        ->get();
                    
                    $onlineAdmins = [];
                    
                    foreach ($admins as $admin) {
                        $lastSeen = Cache::get('user-online-' . $admin->id);
                        
                        if ($lastSeen && now()->diffInSeconds($lastSeen) < 180) {
                            $onlineAdmins[] = $admin->id;
                        }
                    }
                    
                    echo "data: " . json_encode([
                        'type' => 'online_update',
                        'onlineAdmins' => $onlineAdmins,
                        'timestamp' => now()->toISOString()
                    ]) . "\n\n";
                    
                    ob_flush();
                    flush();
                    
                    $lastCheck = $currentTime;
                }
                
                sleep(1);
            }
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache',
            'X-Accel-Buffering' => 'no',
        ]);
    }
    
    /**
     * Ottieni dettagli attività admin
     */
    public function getAdminActivity(Request $request)
    {
        try {
            $adminId = $request->query('admin_id');
            
            if (!$adminId) {
                return response()->json([
                    'success' => false,
                    'message' => 'ID admin richiesto'
                ], 400);
            }
            
            $lastSeen = Cache::get('user-online-' . $adminId);
            $lastActivity = Cache::get('user-activity-' . $adminId);
            
            $isOnline = $lastSeen && now()->diffInSeconds($lastSeen) < 180;
            
            return response()->json([
                'success' => true,
                'admin_id' => $adminId,
                'is_online' => $isOnline,
                'last_seen' => $lastSeen ? $lastSeen->toISOString() : null,
                'last_activity' => $lastActivity,
                'online_minutes' => $isOnline ? ceil(now()->diffInMinutes($lastSeen)) : null
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Errore nel recupero attività'
            ], 500);
        }
    }
    
    /**
     * Reset stato online (per debug/logout)
     */
    public function resetOnlineStatus(Request $request)
    {
        try {
            $userId = $request->user()->id;
            
            // Rimuovi dalla cache
            Cache::forget('user-online-' . $userId);
            Cache::forget('user-activity-' . $userId);
            
            return response()->json([
                'success' => true,
                'message' => 'Stato online resettato'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Errore nel reset'
            ], 500);
        }
    }
}