<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class VilletteController extends Controller
{
    // Lista villette disponibili
    private $villette = [
        'malvasia',
        'minutolo',
        'verdeca',
        'negroamaro',
        'primitivo',
    ];

    public function show($locale, $villa)
    {
        // Controllo se la villetta esiste
        if (!in_array($villa, $this->villette)) {
            abort(404);
        }

        // Carica traduzioni specifiche della villetta
        $translations = [];
        $path = resource_path("js/i18n/{$locale}/villette.json");
        if (file_exists($path)) {
            $json = json_decode(file_get_contents($path), true);
            $translations = $json["vill_{$villa}"] ?? [];
        }

        return Inertia::render('Villette', [
            'villa' => $villa,
            'translations' => $translations,
            'locale' => $locale,
        ]);
    }
}
