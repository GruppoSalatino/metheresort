<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\User;

class AuthAdminController extends Controller
{
    /**
     * Mostra il form di login admin
     */
    public function showLoginForm()
    {
        return Inertia::render('Admin/LoginAdmin'); // componente React dedicato
    }

    /**
     * Login admin
     */
    public function login(Request $request)
    {
        // Validazione base
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        // Controlla se l'utente esiste
        $user = User::where('email', $request->email)->first();

        // Caso: utente non trovato
        if (!$user) {
            return back()->withErrors([
                'email' => 'L\'email non è corretta.',
                'password' => 'La password non è corretta.',
            ]);
        }

        // Logout da altri dispositivi con la stessa password
        Auth::logoutOtherDevices($request->password);

        // Tentativo di login
        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();

            // Verifica se l'utente è admin
            if ($user->is_admin) {
                return redirect()->intended(route('admin.dashboard'));
            } else {
                Auth::logout();
                return back()->withErrors([
                    'email' => 'Accesso negato. Questa sezione è riservata agli admin.',
                ]);
            }
        }

        // Caso password errata
        return back()->withErrors([
            'password' => 'La password non è corretta.',
        ]);
    }

    /**
     * Logout admin
     */
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }
}
