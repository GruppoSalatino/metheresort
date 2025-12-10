<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;

class PageController extends Controller
{
    // Homepage
    public function home($locale = 'it')
    {
        app()->setLocale($locale);
        return Inertia::render('Welcome', [
            'locale' => $locale
        ]);
    }

    // Pagina villette dinamica
    public function villa($locale, $villa)
    {
        $allowed = ['malvasia', 'minutolo', 'verdeca', 'negroamaro', 'primitivo'];

        if (!in_array($villa, $allowed)) {
            abort(404);
        }

        app()->setLocale($locale);
        return Inertia::render('Villette/' . ucfirst($villa), [
            'locale' => $locale,
            'villa' => $villa
        ]);
    }

    // Pagina servizi dinamica
    // public function servizio($locale, $servizio)
    // {
    //     $mapping = [
    //         'ristorante' => 'Ristorante',
    //         'eventi' => 'Eventi',
    //         'resortspa' => 'ResortSpa',
    //     ];

    //     if (!array_key_exists($servizio, $mapping)) {
    //         abort(404);
    //     }

    //     app()->setLocale($locale);
    //     return Inertia::render('Servizi/' . $mapping[$servizio], [
    //         'locale' => $locale,
    //         'servizio' => $servizio
    //     ]);
    // }

    // // Contatti e FAQ
    // public function contatti($locale = 'it')
    // {
    //     app()->setLocale($locale);
    //     return Inertia::render('Contatti', ['locale' => $locale]);
    // }

    // public function faq($locale = 'it')
    // {
    //     app()->setLocale($locale);
    //     return Inertia::render('FAQ', ['locale' => $locale]);
    // }
}