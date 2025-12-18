<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthAdminController extends Controller
{
    // Mostra il form di login admin
    public function showLoginForm()
    {
        return Inertia::render('Admin/LoginAdmin'); // componente React dedicato
    }

    // Login admin
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        // Logout da altri dispositivi
        Auth::logoutOtherDevices($request->password);

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            $user = Auth::user();

            if ($user->is_admin) {
                return redirect()->intended(route('admin.dashboard'));
            } else {
                Auth::logout();

                return back()->withErrors([
                    'email' => 'Accesso negato. Questa sezione è riservata agli admin.',
                ]);
            }
        }

        return back()->withErrors([
            'email' => 'Le credenziali non sono corrette.',
        ]);
    }

    // Logout admin
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }
}
