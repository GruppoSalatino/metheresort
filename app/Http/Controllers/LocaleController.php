<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Session;

class LocaleController extends Controller
{
    public function setLocale($lang)
    {
        // Lista lingue supportate
        $availableLocales = ['it', 'en', 'de', 'fr'];

        if (in_array($lang, $availableLocales)) {
            App::setLocale($lang);
            Session::put('locale', $lang);
        }

        return redirect()->back(); // torna alla pagina precedente
    }
}
