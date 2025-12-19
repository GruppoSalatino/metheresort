<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Validator;

class SettingsController extends Controller
{
    public function index()
    {
        return response()->json([
            'site_name' => Cache::get('site_name', config('app.name', 'Admin Panel')),
            'admin_email' => Cache::get('admin_email', auth()->user()->email),
            'timezone' => Cache::get('timezone', config('app.timezone', 'UTC')),
            'items_per_page' => Cache::get('items_per_page', 10),
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'siteName' => 'required|string|max:255',
            'adminEmail' => 'required|email',
            'timezone' => 'required|string|timezone',
            'itemsPerPage' => 'required|integer|min:5|max:100',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors(),
                'message' => 'Errore di validazione'
            ], 422);
        }

        $validated = $validator->validated();

        // Salva in cache (permanente per 30 giorni)
        Cache::put('site_name', $validated['siteName'], 60 * 24 * 30);
        Cache::put('admin_email', $validated['adminEmail'], 60 * 24 * 30);
        Cache::put('timezone', $validated['timezone'], 60 * 24 * 30);
        Cache::put('items_per_page', $validated['itemsPerPage'], 60 * 24 * 30);
        
        // Rimuovi dalla cache le impostazioni che non usi più
        Cache::forget('email_notifications');
        Cache::forget('maintenance_mode');

        return response()->json([
            'message' => 'Impostazioni salvate con successo!',
            'settings' => $validated
        ]);
    }
}