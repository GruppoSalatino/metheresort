<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class AuthAdminController extends Controller
{
    // ======================
    // LOGIN ADMIN (PUBBLICO)
    // ======================
    
    public function showLoginForm()
    {
        // Se già loggato, vai alla dashboard
        if (Auth::guard('admin')->check()) {
            return redirect()->route('admin.dashboard');
        }
        
        return Inertia::render('Admin/LoginAdmin');
    }
    
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);
        
        // Cerca l'admin
        $admin = Admin::where('email', $request->email)->first();
        
        if (!$admin) {
            return back()->withErrors(['email' => 'Email non trovata'])->withInput();
        }
        
        // Verifica se è attivo
        if (!$admin->is_active) {
            return back()->withErrors(['email' => 'Account disattivato'])->withInput();
        }
        
        // Tenta il login
        if (Auth::guard('admin')->attempt(
            ['email' => $request->email, 'password' => $request->password, 'is_active' => true],
            $request->filled('remember')
        )) {
            $request->session()->regenerate();
            return redirect()->route('admin.dashboard')->with('success', 'Accesso eseguito');
        }
        
        return back()->withErrors(['password' => 'Password errata'])->withInput();
    }
    
    // ======================
    // REGISTER ADMIN (PUBBLICO)
    // ======================
    
    public function showRegisterForm()
    {
        // Se già loggato, vai alla dashboard
        if (Auth::guard('admin')->check()) {
            return redirect()->route('admin.dashboard');
        }
        
        return Inertia::render('Admin/RegisterAdmin');
    }
    
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:admins,email',
            'password' => 'required|string|min:8|confirmed',
        ]);
        
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }
        
        try {
            // Crea l'admin - SEMPRE attivo
            $admin = Admin::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'is_active' => true,
                'is_super_admin' => true, // TUTTI sono super admin
                'role' => 'admin',
            ]);
            
            // Logga automaticamente
            Auth::guard('admin')->login($admin);
            
            return redirect()->route('admin.dashboard')->with('success', 'Registrazione completata!');
                
        } catch (\Exception $e) {
            return back()->with('error', 'Errore: ' . $e->getMessage())->withInput();
        }
    }
    
    // ======================
    // LOGOUT
    // ======================
    
    public function logout(Request $request)
    {
        Auth::guard('admin')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        
        return redirect()->route('admin.login')->with('success', 'Logout eseguito');
    }
}