<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function destroy(User $user)
    {
        // Previeni l'eliminazione di se stessi
        if ($user->id === auth()->id()) {
            return back()->with('error', 'Non puoi eliminare il tuo account!');
        }
        
        $user->delete();
        
        return back()->with('success', 'Utente eliminato con successo!');
    }
    
    public function promote(User $user)
    {
        // Previeni la promozione di se stessi (già admin)
        if ($user->id === auth()->id()) {
            return back()->with('error', 'Sei già un amministratore!');
        }
        
        $user->update(['is_admin' => true]);
        
        return back()->with('success', 'Utente promosso ad amministratore!');
    }
    
    public function demote(User $user)
    {
        // Previeni il demote di se stessi
        if ($user->id === auth()->id()) {
            return back()->with('error', 'Non puoi rimuovere i tuoi privilegi da amministratore!');
        }
        
        $user->update(['is_admin' => false]);
        
        return back()->with('success', 'Utente rimosso dagli amministratori!');
    }
}