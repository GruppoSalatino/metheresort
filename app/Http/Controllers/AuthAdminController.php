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
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $email = $request->email;
        $password = $request->password;

        $user = User::where('email', $email)->first();

        // Nessun utente trovato
        if (!$user) {
            return back()->withErrors([
                'email' => "L'email non è corretta",
                'password' => "", // password non evidenziata
                'toast' => "Utente non trovato",
            ])->withInput([
                'password' => $password, // lascia password inserita se corretta
            ]);
        }

        // Password sbagliata
        if (!Auth::attempt(['email' => $email, 'password' => $password])) {
            return back()->withErrors([
                'password' => "La password è errata",
                'email' => "", // email corretta non evidenziata
                'toast' => "La password è errata",
            ])->withInput([
                'email' => $email, // lascia email inserita se corretta
            ]);
        }

        // Logout da altri dispositivi
        Auth::logoutOtherDevices($password);

        $request->session()->regenerate();

        // Controllo admin
        if (!$user->is_admin) {
            Auth::logout();
            return back()->withErrors([
                'email' => 'Accesso negato. Questa sezione è riservata agli admin.',
                'password' => 'Accesso negato. Questa sezione è riservata agli admin.',
                'toast' => 'Accesso negato. Questa sezione è riservata agli admin',
            ])->withInput([
                'email' => $email,
                'password' => $password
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
