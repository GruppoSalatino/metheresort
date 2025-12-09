<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

Route::get('/villette/{villetta}', function ($villetta) {
    $allowed = ['malvasia', 'minutolo', 'verdeca', 'negroamaro', 'primitivo'];

    if (!in_array($villetta, $allowed)) {
        abort(404);
    }

    return Inertia::render("Villette/" . ucfirst($villetta));
});

