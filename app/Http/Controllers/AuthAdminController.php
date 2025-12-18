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

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            // Email non trovata
            return back()->withErrors([
                'email' => 'L\'email non è corretta.',
                'toast' => 'Utente non trovato',
            ])->withInput($request->only('password')); // Mantieni password inserita
        }

        if (!Auth::attempt($request->only('email', 'password'))) {
            // Solo password sbagliata
            return back()->withErrors([
                'password' => 'La password non è corretta.',
                'toast' => 'Le credenziali non sono corrette',
            ])->withInput($request->only('email')); // Mantieni email inserita
        }

        // Logout da altri dispositivi
        Auth::logoutOtherDevices($request->password);
        $request->session()->regenerate();

        // Solo admin
        if (!$user->is_admin) {
            Auth::logout();
            return back()->withErrors([
                'email' => 'Accesso negato. Questa sezione è riservata agli admin.',
                'toast' => 'Le credenziali non sono corrette',
            ])->withInput($request->only('email')); 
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
