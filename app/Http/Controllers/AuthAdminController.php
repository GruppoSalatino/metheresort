<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthAdminController extends Controller
{
    // Mostra il form di login admin
    public function showLoginForm()
    {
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

        $user = User::where('email', $email)->first();

        // Utente non trovato
        if (! $user) {
            return back()->withErrors([
                'email' => "L'email non è corretta",
                'toast' => 'Utente non trovato',
            ])->withInput();
        }

        // Password errata
        if (! Auth::attempt(['email' => $email, 'password' => $password])) {
            return back()->withErrors([
                'password' => 'La password è errata',
                'toast' => 'La password è errata',
            ]);
        }

        // Logout da altri dispositivi (limita login su singolo device)
        Auth::logoutOtherDevices($password);

        // Rigenera sessione per sicurezza
        $request->session()->regenerate();

        // Controllo admin
        if (! $user->is_admin) {
            Auth::logout();

            return back()->withErrors([
                'toast' => 'Accesso negato. Questa sezione è riservata agli admin',
            ])->withInput([
                'email' => $email,
                'password' => $password,
            ]);
        }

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
