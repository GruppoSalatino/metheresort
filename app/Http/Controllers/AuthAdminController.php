<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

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

        // Entrambi errati
        if (! $user) {
            return back()->withErrors([
                'email' => "L'email non è corretta",
                'password' => 'La password non è corretta',
                'toast' => 'Utente non trovato',
            ]);
        }

        // Password sbagliata
        if (! Auth::attempt(['email' => $email, 'password' => $password])) {
            return back()->withErrors([
                'password' => 'La password è errata',
                'toast' => 'La password è errata',
            ]);
        }

        // Logout da altri dispositivi
        Auth::logoutOtherDevices($password);
        $request->session()->regenerate();

        // Controllo admin
        if (! $user->is_admin) {
            Auth::logout();

            return back()->withErrors([
                'toast' => 'Accesso negato. Questa sezione è riservata agli admin',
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
