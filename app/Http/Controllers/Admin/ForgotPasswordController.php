<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Auth\Events\PasswordReset;
use App\Models\User;

class ForgotPasswordController extends Controller
{
    // Mostra form per richiedere reset password
    public function showLinkRequestForm()
    {
        return inertia('Admin/ForgotPassword');
    }

    // Invia email con link reset
    public function sendResetLinkEmail(Request $request)
    {
        $request->validate(['email' => 'required|email']);
        
        // Verifica che l'utente esista e sia un admin
        $user = User::where('email', $request->email)
                    ->where('is_admin', true)
                    ->first();
        
        if (!$user) {
            return back()->withErrors([
                'email' => 'Nessun account amministratore trovato con questa email.'
            ]);
        }
        
        // Usa il broker standard (non c'è bisogno di specificarlo se usi lo stesso)
        $status = Password::sendResetLink(
            $request->only('email')
        );
        
        return $status === Password::RESET_LINK_SENT
            ? back()->with(['status' => __($status)])
            : back()->withErrors(['email' => __($status)]);
    }

    // Mostra form per resettare password
    public function showResetForm(Request $request, $token = null)
    {
        return inertia('Admin/ResetPassword', [
            'token' => $token,
            'email' => $request->email
        ]);
    }

    // Resetta la password
    public function reset(Request $request)
    {
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|confirmed|min:8',
        ]);
        
        // Verifica che sia un admin prima del reset
        $user = User::where('email', $request->email)
                    ->where('is_admin', true)
                    ->first();
        
        if (!$user) {
            return back()->withErrors([
                'email' => 'Accesso negato. Solo amministratori possono resettare la password qui.'
            ]);
        }
        
        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(60),
                ])->save();
                
                event(new PasswordReset($user));
            }
        );
        
        return $status == Password::PASSWORD_RESET
            ? redirect()->route('admin.login')->with('success', 'Password reimpostata con successo!')
            : back()->withErrors(['email' => [__($status)]]);
    }
}