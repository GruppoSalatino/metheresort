<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class ProfileController extends Controller
{
    public function update(Request $request)
    {
        $user = Auth::user();

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'currentPassword' => 'nullable|string',
            'newPassword' => 'nullable|string|min:8|confirmed',
            'newPassword_confirmation' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }

        $validated = $validator->validated();

        // Se viene fornita la password attuale, verificala
        if (!empty($validated['currentPassword'])) {
            if (!Hash::check($validated['currentPassword'], $user->password)) {
                return back()->withErrors([
                    'currentPassword' => 'La password attuale non è corretta.'
                ])->withInput();
            }

            // Se la password attuale è corretta, aggiorna la nuova password
            if (!empty($validated['newPassword'])) {
                $user->password = Hash::make($validated['newPassword']);
            }
        }

        // Aggiorna i dati dell'utente
        $user->name = $validated['name'];
        $user->email = $validated['email'];
        $user->save();

        return back()->with('success', 'Profilo aggiornato con successo!');
    }
}