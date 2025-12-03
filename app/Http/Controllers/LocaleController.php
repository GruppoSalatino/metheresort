<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LocaleController extends Controller
{
    public function switch($lang)
    {
        $availableLocales = ['it', 'en', 'de', 'fr'];

        if (in_array($lang, $availableLocales)) {
            session(['locale' => $lang]);
            app()->setLocale($lang);
        }

        return redirect()->back();
    }
}
