<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Cache; // Assicurati che questa riga sia presente
use Inertia\Inertia;

class AuthAdminController extends Controller
{
    // ======================
    // LOGIN ADMIN (PUBBLICO)
    // ======================
    
    public function showLoginForm()
    {
        if (Auth::guard('admin')->check()) {
            return redirect()->route('admin.dashboard');
        }
        
        return Inertia::render('Admin/LoginAdmin');
    }
    
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required|min:6',
        ]);
        
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }
        
        $admin = Admin::where('email', $request->email)->first();
        
        if (!$admin) {
            return back()->withErrors(['email' => 'Email non trovata'])->withInput();
        }
        
        if (!$admin->is_active) {
            return back()->withErrors(['email' => 'Account disattivato'])->withInput();
        }
        
        if (Auth::guard('admin')->attempt(
            [
                'email' => $request->email, 
                'password' => $request->password
            ]
        )) {
            $request->session()->regenerate();
            
            // AGGIORNA: Salva l'ora del login e resetta il logout
            $admin->last_login_at = now();
            $admin->last_logout_at = null; // Resetta il logout
            $admin->save();
            
            // Aggiungi alla cache online - TTL aumentato per sicurezza
            Cache::put('admin-online-' . $admin->id, now(), now()->addMinutes(5));
            
            return redirect()->route('admin.dashboard')
                ->with('success', 'Accesso eseguito con successo');
        }
        
        return back()->withErrors(['password' => 'Password errata'])->withInput();
    }
    
    // ======================
    // REGISTER ADMIN (PUBBLICO)
    // ======================
    
    public function showRegisterForm()
    {
        if (Auth::guard('admin')->check()) {
            return redirect()->route('admin.dashboard');
        }
        
        return Inertia::render('Admin/RegisterAdmin');
    }
    
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255|min:2',
            'email' => 'required|email|unique:admins,email',
            'password' => [
                'required',
                'string',
                'min:8',
                'confirmed',
                'regex:/[a-z]/',
                'regex:/[A-Z]/',  
                'regex:/[0-9]/',
                'regex:/[@$!%*#?&]/',
            ],
        ], [
            'name.required' => 'Il nome è obbligatorio',
            'name.min' => 'Il nome deve avere almeno 2 caratteri',
            'email.required' => 'L\'email è obbligatoria',
            'email.email' => 'Inserisci un\'email valida',
            'email.unique' => 'Questa email è già registrata',
            'password.required' => 'La password è obbligatoria',
            'password.min' => 'La password deve avere almeno 8 caratteri',
            'password.confirmed' => 'Le password non corrispondono',
            'password.regex' => 'La password deve contenere: lettere maiuscole, minuscole, numeri e caratteri speciali',
        ]);
        
        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput()
                ->with('error', 'Correggi gli errori nel form');
        }
        
        try {
            $admin = Admin::create([
                'name' => trim($request->name),
                'email' => trim($request->email),
                'password' => Hash::make($request->password),
                'is_active' => true,
                'is_super_admin' => true,
                'role' => 'admin',
                'last_login_at' => now(), // Imposta il login al momento della registrazione
                'last_logout_at' => null, // Imposta null perché l'utente viene loggato immediatamente
            ]);
            
            // Logica di login dopo la registrazione
            Auth::guard('admin')->login($admin);
            $request->session()->regenerate();
            
            // AGGIUNGI QUESTA PARTE: Imposta la cache online con TTL più lungo
            Cache::put('admin-online-' . $admin->id, now(), now()->addMinutes(5));
            
            // Log per debug
            \Log::info('Admin registrato e messo online', [
                'admin_id' => $admin->id,
                'name' => $admin->name,
                'email' => $admin->email,
                'cache_key' => 'admin-online-' . $admin->id,
                'timestamp' => now()->toISOString()
            ]);
            
            return redirect()->route('admin.dashboard')
                ->with('success', 'Registrazione completata con successo!');
                
        } catch (\Exception $e) {
            \Log::error('Errore registrazione admin: ' . $e->getMessage());
            return redirect()->back()
                ->with('error', 'Errore durante la registrazione: ' . $e->getMessage())
                ->withInput();
        }
    }
    
    // ======================
    // LOGOUT
    // ======================
    
    public function logout(Request $request)
    {
        $adminId = Auth::guard('admin')->id();
        $admin = Auth::guard('admin')->user();
        
        \Log::info('=== LOGOUT ADMIN START ===', [
            'admin_id' => $adminId,
            'admin_name' => $admin ? $admin->name : 'Unknown',
            'session_id' => session()->getId()
        ]);
        
        // IMPORTANTE: Salva l'ora del logout nel database
        if ($admin) {
            $admin->last_logout_at = now();
            $admin->save();
            \Log::info('Salvato last_logout_at per admin', ['admin_id' => $adminId, 'time' => now()]);
        }
        
        // Rimuovi dalla cache
        if ($adminId) {
            try {
                Cache::forget('admin-online-' . $adminId);
                Cache::forget('admin-activity-' . $adminId);
                \Log::info('Cache pulita per admin', ['admin_id' => $adminId]);
            } catch (\Exception $cacheError) {
                \Log::warning('Errore pulizia cache', [
                    'error' => $cacheError->getMessage(),
                    'admin_id' => $adminId
                ]);
            }
        }
        
        // Logout
        Auth::guard('admin')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        
        \Log::info('=== LOGOUT ADMIN COMPLETED ===', ['admin_id' => $adminId]);
        
        return redirect()->route('admin.login')
            ->with('success', 'Logout eseguito. Stato: Disconnesso');
    }
}