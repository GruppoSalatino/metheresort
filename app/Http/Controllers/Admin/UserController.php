<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    public function destroy(User $user)
    {
        // Previeni l'eliminazione di se stessi
        if ($user->id === auth()->id()) {
            return back()->with('error', 'Non puoi eliminare il tuo account!');
        }

        try {
            $deletedId = $user->id;
            $maxId = User::max('id');

            // Disabilita temporaneamente i vincoli (per sicurezza)
            DB::statement('SET FOREIGN_KEY_CHECKS=0');

            // Elimina l'utente
            $user->delete();

            // Se l'ID eliminato non è l'ultimo, riordina
            if ($deletedId < $maxId) {
                // Riduci di 1 tutti gli ID maggiori
                User::where('id', '>', $deletedId)
                    ->update(['id' => DB::raw('id - 1')]);

                // Aggiorna l'auto increment
                $newMaxId = $maxId - 1;
                DB::statement("ALTER TABLE users AUTO_INCREMENT = {$newMaxId}");
            }

            // Riabilita i vincoli
            DB::statement('SET FOREIGN_KEY_CHECKS=1');

            return back()->with('success', 'Utente eliminato con successo! Gli ID sono stati riordinati.');

        } catch (\Exception $e) {
            // Riabilita i vincoli in caso di errore
            DB::statement('SET FOREIGN_KEY_CHECKS=1');

            return back()->with('error', 'Errore durante l\'eliminazione: ' . $e->getMessage());
        }
    }
}