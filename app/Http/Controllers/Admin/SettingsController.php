<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class SettingsController extends Controller
{
    public function index()
    {
        return response()->json([
            'site_name' => Cache::get('site_name', config('app.name')),
            'admin_email' => Cache::get('admin_email', config('mail.from.address')),
            'timezone' => Cache::get('timezone', config('app.timezone')),
            'email_notifications' => Cache::get('email_notifications', true),
            'items_per_page' => Cache::get('items_per_page', 10),
            'maintenance_mode' => Cache::get('maintenance_mode', false),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'siteName' => 'required|string|max:255',
            'adminEmail' => 'required|email',
            'timezone' => 'required|string|timezone',
            'emailNotifications' => 'boolean',
            'itemsPerPage' => 'integer|min:5|max:100',
            'maintenanceMode' => 'boolean',
        ]);

        // Salva in cache (potresti anche salvare in database)
        Cache::put('site_name', $validated['siteName']);
        Cache::put('admin_email', $validated['adminEmail']);
        Cache::put('timezone', $validated['timezone']);
        Cache::put('email_notifications', $validated['emailNotifications']);
        Cache::put('items_per_page', $validated['itemsPerPage']);
        Cache::put('maintenance_mode', $validated['maintenanceMode']);

        return back()->with('success', 'Impostazioni salvate con successo!');
    }
}