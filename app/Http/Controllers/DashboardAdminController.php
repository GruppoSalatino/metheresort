<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;

class DashboardAdminController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/DashboardAdmin', [
            'users' => User::select('id', 'name', 'email', 'is_admin', 'created_at')
                ->orderBy('created_at', 'desc')
                ->get()
        ]);
    }
}
