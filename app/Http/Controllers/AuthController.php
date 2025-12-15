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

    // public function login(Request $request)
    // {
    //     $credentials = $request->validate([
    //         'email'    => ['required', 'email'],
    //         'password' => ['required'],
    //     ]);

    //     if (Auth::attempt($credentials)) {
    //         $request->session()->regenerate();

    //         // 🔐 ADMIN
    //         if (Auth::user()->is_admin == 1) {
    //             return redirect()->intended(route('admin.dashboard'));
    //         }

    //         // 👤 UTENTE NORMALE
    //         return redirect()->intended('/');
    //     }

    //     return back()->withErrors([
    //         'email' => 'Credenziali non valide.',
    //     ])->onlyInput('email');
    // }

    public function login(Request $request)
    {
        \Log::info('========== LOGIN ATTEMPT ==========');
        \Log::info('IP: ' . $request->ip());
        \Log::info('Email: ' . $request->email);
        \Log::info('Session ID prima: ' . session()->getId());

        $credentials = $request->validate([
            'email'    => ['required', 'email'],
            'password' => ['required'],
        ]);

        \Log::info('Credenziali validate');

        if (Auth::attempt($credentials)) {
            $user = Auth::user();
            \Log::info('✅ AUTH SUCCESS', [
                'user_id' => $user->id,
                'email' => $user->email,
                'is_admin' => $user->is_admin
            ]);

            $request->session()->regenerate();
            \Log::info('Session rigenerata', [
                'new_session_id' => session()->getId(),
                'session_data' => session()->all()
            ]);

            // DEBUG: controlla subito dopo il login
            \Log::info('Check immediato Auth::check(): ' . (Auth::check() ? 'TRUE' : 'FALSE'));

            // 🔐 ADMIN
            if ($user->is_admin == 1) {
                \Log::info('👉 Redirect a admin.dashboard');
                return redirect()->intended(route('admin.dashboard'));
            }

            // 👤 UTENTE NORMALE
            \Log::info('👉 Redirect a home');
            return redirect()->intended('/');
        }

        \Log::warning('❌ AUTH FAILED per email: ' . $request->email);
        return back()->withErrors([
            'email' => 'Credenziali non valide.',
        ])->onlyInput('email');
    }
    public function register(Request $request)
    {
        $data = $request->validate([
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'unique:users'],
            'password' => ['required', 'min:6'],
        ]);

        $user = User::create([
            'name'     => $data['name'],
            'email'    => $data['email'],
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
