<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthAdminController extends Controller
{
    // Mostra il form di login admin
    public function showLoginForm()
    {
        // Se l'utente è già autenticato e admin, redirect alla dashboard
        if (Auth::check() && Auth::user()->is_admin) {
            return redirect()->route('admin.dashboard');
        }
        
        return Inertia::render('Admin/LoginAdmin');
    }

    // Login admin
    public function login(Request $request)
    {
        // Validazione dei campi
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $email = $request->email;
        $password = $request->password;

        // Trova l'utente prima del tentativo di login
        $user = User::where('email', $email)->first();

        // Utente non trovato
        if (!$user) {
            return back()->withErrors([
                'email' => "L'email non è corretta",
            ])->withInput($request->only('email'));
        }

        // Tenta il login con le credenziali
        if (!Auth::attempt(['email' => $email, 'password' => $password], $request->filled('remember'))) {
            return back()->withErrors([
                'password' => 'La password è errata',
            ])->withInput($request->only('email'));
        }

        // Rigenera sessione per sicurezza (IMPORTANTE!)
        $request->session()->regenerate();

        // Controllo admin - recupera l'utente autenticato
        $authenticatedUser = Auth::user();
        
        if (!$authenticatedUser->is_admin) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return back()->withErrors([
                'email' => 'Accesso negato. Questa sezione è riservata agli amministratori',
            ])->withInput($request->only('email'));
        }

        // Logout da altri dispositivi (opzionale, commenta se non vuoi)
        // Auth::logoutOtherDevices($password);

        // Accesso riuscito, reindirizza al dashboard
        return redirect()
            ->route('admin.dashboard')
            ->with('success', 'Accesso eseguito con successo');
    }

    // Logout admin
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()
            ->route('admin.login')
            ->with('success', 'Logout eseguito con successo');
    }
}