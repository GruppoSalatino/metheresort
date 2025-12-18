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
        // Validazione base
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $email = $request->email;
        $password = $request->password;

        $user = User::where('email', $email)->first();

        // Nessun utente trovato
        if (!$user) {
            return back()->withErrors([
                'email' => "L'email non è corretta.",
                'password' => "La password non è corretta.",
                'toast' => 'Utente non trovato',
            ])->withInput([
                'email' => $email, // mantieni email inserita
                'password' => $password, // mantieni password inserita
            ]);
        }

        // Password errata
        if (!Auth::attempt(['email' => $email, 'password' => $password])) {
            return back()->withErrors([
                'password' => 'La password non è corretta.',
                'toast' => 'Le credenziali non sono corrette',
            ])->withInput([
                'email' => $email, // mantieni email corretta
            ]);
        }

        // Logout da altri dispositivi
        Auth::logoutOtherDevices($password);
        $request->session()->regenerate();

        // Solo admin
        if (!$user->is_admin) {
            Auth::logout();
            return back()->withErrors([
                'email' => 'Accesso negato. Questa sezione è riservata agli admin.',
                'toast' => 'Accesso negato. Questa sezione è riservata agli admin',
            ])->withInput([
                'email' => $email, 
                'password' => $password,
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
