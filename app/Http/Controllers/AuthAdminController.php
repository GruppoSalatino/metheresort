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
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return back()->withErrors([
                'email' => 'L\'email non è corretta.',
                'password' => 'La password non è corretta.',
                'toast' => 'Utente non trovato'
            ]);
        }

        if (!Auth::attempt($credentials)) {
            // Solo password errata
            return back()->withErrors([
                'password' => 'La password non è corretta.',
                'toast' => 'Le credenziali non sono corrette'
            ]);
        }

        $request->session()->regenerate();

        if (!$user->is_admin) {
            Auth::logout();
            return back()->withErrors([
                'email' => 'Accesso negato. Questa sezione è riservata agli admin.',
                'toast' => 'Le credenziali non sono corrette'
            ]);
        }

        // Logout da altri dispositivi
        Auth::logoutOtherDevices($request->password);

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
