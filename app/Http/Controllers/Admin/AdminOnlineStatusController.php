<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin; // USA Admin, non User
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class AdminOnlineStatusController extends Controller
{
    /**
     * API Debug pubblica - test endpoint
     */
    public function debug(Request $request)
    {
        return response()->json([
            'success' => true,
            'message' => 'API Admin Online Status - Debug',
            'timestamp' => now()->toISOString(),
            'debug' => [
                'php_version' => PHP_VERSION,
                'laravel_version' => app()->version(),
                'cache_driver' => config('cache.default'),
                'session_driver' => config('session.driver'),
                'admin_authenticated' => Auth::guard('admin')->check(),
                'user_id' => Auth::guard('admin')->check() ? Auth::guard('admin')->id() : null,
                'is_super_admin' => Auth::guard('admin')->check() ? Auth::guard('admin')->user()->is_super_admin : false,
                'web_authenticated' => Auth::check(),
                'web_user_id' => Auth::check() ? Auth::id() : null,
                'request_ip' => $request->ip(),
                'request_method' => $request->method(),
                'request_url' => $request->fullUrl()
            ]
        ]);
    }
    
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
            
            $admin = Auth::guard('admin')->user();
            $currentUserId = $admin->id;
            
            Log::info('AdminOnlineStatus: getOnlineAdmins chiamata', [
                'user_id' => $currentUserId,
                'user_name' => $admin->name,
                'is_super_admin' => $admin->is_super_admin,
                'role' => $admin->role,
                'ip' => $request->ip()
            ]);
            
            // Memorizza nella cache che l'admin corrente è online
            Cache::put('admin-online-' . $currentUserId, now(), now()->addMinutes(5));
            
            // Recupera tutti gli admin dalla tabella admins
            $admins = Admin::select('id', 'name', 'email', 'is_active', 'last_login_at', 'role', 'is_super_admin')
                ->get();
            
            $onlineAdmins = [];
            
            foreach ($admins as $admin) {
                $lastSeen = Cache::get('admin-online-' . $admin->id);
                
                // Considera online se visto negli ultimi 3 minuti
                if ($lastSeen && now()->diffInSeconds($lastSeen) < 180) {
                    $onlineAdmins[] = $admin->id;
                }
            }
            
            // Se nessuno è online, aggiungi l'admin corrente
            if (empty($onlineAdmins) && $currentUserId) {
                $onlineAdmins[] = $currentUserId;
                Cache::put('admin-online-' . $currentUserId, now(), now()->addMinutes(5));
            }
            
            Log::info('AdminOnlineStatus: online admins trovati', [
                'onlineAdmins' => $onlineAdmins,
                'total_admins' => $admins->count(),
                'current_user_id' => $currentUserId
            ]);
            
            return response()->json([
                'success' => true,
                'onlineAdmins' => $onlineAdmins,
                'currentUserId' => $currentUserId,
                'isOnline' => in_array($currentUserId, $onlineAdmins),
                'totalAdmins' => $admins->count(),
                'activeAdmins' => $admins->where('is_active', true)->count(),
                'inactiveAdmins' => $admins->where('is_active', false)->count(),
                'timestamp' => now()->toISOString(),
                'cache_info' => [
                    'driver' => config('cache.default'),
                    'online_count' => count($onlineAdmins)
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
            
            // Memorizza l'ultima attività nella cache
            Cache::put('admin-online-' . $userId, now(), now()->addMinutes(5));
            
            // Log per debug
            Log::debug('AdminOnlineStatus: heartbeat ricevuto', [
                'user_id' => $userId,
                'user_name' => $admin->name,
                'timestamp' => now()->toISOString()
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Heartbeat ricevuto',
                'user_id' => $userId,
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
    
    /**
     * Versione semplificata per debug
     */
    public function simpleStatus(Request $request)
    {
        $adminAuthenticated = Auth::guard('admin')->check();
        $currentUserId = $adminAuthenticated ? Auth::guard('admin')->id() : null;
        $admin = $adminAuthenticated ? Auth::guard('admin')->user() : null;
        
        // Per debug, mettiamo sempre l'admin corrente come online
        Cache::put('admin-online-' . $currentUserId, now(), now()->addMinutes(5));
        
        return response()->json([
            'success' => true,
            'onlineAdmins' => $currentUserId ? [$currentUserId] : [],
            'currentUserId' => $currentUserId,
            'isOnline' => true,
            'timestamp' => now()->toISOString(),
            'auth_info' => [
                'admin_authenticated' => $adminAuthenticated,
                'user_id' => $currentUserId,
                'is_super_admin' => $admin ? $admin->is_super_admin : false,
                'role' => $admin ? $admin->role : null,
                'user_name' => $admin ? $admin->name : null,
                'session_id' => session()->getId(),
                'guard_used' => 'admin'
            ]
        ]);
    }
}