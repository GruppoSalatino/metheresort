<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\User;

class AuthAdminController extends Controller
{
    public function showLoginForm()
    {
        return Inertia::render('Admin/LoginAdmin');
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        $user = User::where('email', $request->email)->first();

        // Nessun utente trovato
        if (!$user) {
            return back()->withErrors([
                'email' => 'L\'email non è corretta.',
                'password' => 'La password non è corretta.',
                'toast' => 'Utente non trovato',
            ]);
        }

        // Tentativo di login
        if (!Auth::attempt($request->only('email', 'password'))) {
            // Solo password sbagliata
            return back()->withErrors([
                'password' => 'La password non è corretta.',
                'toast' => 'Le credenziali non sono corrette',
            ]);
        }

        // Logout da altri dispositivi
        Auth::logoutOtherDevices($request->password);
        $request->session()->regenerate();

        // Controllo admin
        if (!$user->is_admin) {
            Auth::logout();
            return back()->withErrors([
                'email' => 'Accesso negato. Questa sezione è riservata agli admin.',
                'toast' => 'Le credenziali non sono corrette',
            ]);
        }

        return redirect()->intended(route('admin.dashboard'));
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }
}
