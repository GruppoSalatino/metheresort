<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }

    public function showRegister()
    {
        return Inertia::render('Auth/Register');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (Auth::attempt($credentials)) {
            // DEBUG: verifica se l'utente è autenticato
            dd([
                'authenticated' => Auth::check(),
                'user_id' => Auth::id(),
                'is_admin' => Auth::user()->is_admin ?? null,
            ]);

            $request->session()->regenerate();

            // 🔐 ADMIN
            // if (Auth::user()->is_admin == 1) {
            //     return redirect()->intended(route('admin.dashboard'));
            // }

            // // 👤 UTENTE NORMALE
            // return redirect()->intended('/');

            if (Auth::user()->is_admin == 1) {
                return redirect('/admin');
            }

            return redirect('/');
        }

        return back()->withErrors([
            'email' => 'Credenziali non valide.',
        ])->onlyInput('email');
    }

    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'unique:users'],
            'password' => ['required', 'min:6'],
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'is_admin' => 0,
        ]);

        Auth::login($user);

        return redirect('/');
    }

    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }
}
