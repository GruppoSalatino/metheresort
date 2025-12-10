<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class PageController extends Controller
{
    // Homepage
    public function home()
    {
        return Inertia::render('Welcome');
    }

    // Pagina villette dinamica
    public function villa($villa)
    {
        $allowed = ['malvasia', 'minutolo', 'verdeca', 'negroamaro', 'primitivo'];

        if (! in_array($villa, $allowed)) {
            abort(404);
        }

        // Il nome deve corrispondere esattamente al path del componente
        return Inertia::render('Villette/'.ucfirst($villa));
    }

    // Pagina servizi dinamica
    // public function servizio($servizio)
    // {
    //     $mapping = [
    //         'ristorante' => 'Ristorante',
    //         'eventi' => 'Eventi',
    //         'resortspa' => 'ResortSpa',
    //     ];

    //     if (! array_key_exists($servizio, $mapping)) {
    //         abort(404);
    //     }

    //     return Inertia::render('Servizi/'.$mapping[$servizio]);
    // }

    // Contatti e FAQ
    // public function contatti()
    // {
    //     return Inertia::render('Contatti');
    // }

    // public function faq()
    // {
    //     return Inertia::render('FAQ');
    // }
}
