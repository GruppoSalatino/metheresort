<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class RegisterAdminController extends Controller
{
    // Mostra form di registrazione (solo per super admin)
    public function showRegisterForm()
    {
        // Verifica che l'utente sia super admin
        if (!Auth::guard('admin')->check() || !Auth::guard('admin')->user()->isSuperAdmin()) {
            return redirect()->route('admin.login')
                ->with('error', 'Solo i Super Admin possono registrare nuovi amministratori.');
        }

        return Inertia::render('Admin/RegisterAdmin');
    }

    // Registra nuovo admin
    public function register(Request $request)
    {
        // Verifica che l'utente sia super admin
        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin || !$currentAdmin->isSuperAdmin()) {
            return redirect()->route('admin.login')
                ->with('error', 'Accesso non autorizzato.');
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:admins,email',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|in:admin,manager,editor',
            'is_super_admin' => 'boolean',
        ]);

        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput()
                ->with('error', 'Errore di validazione.');
        }

        try {
            $admin = Admin::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => $request->role,
                'is_super_admin' => $request->boolean('is_super_admin', false),
                'is_active' => true,
            ]);

            return redirect()->route('admin.login')
                ->with('success', 'Amministratore registrato con successo! Ora può effettuare il login.');

        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Errore durante la registrazione: ' . $e->getMessage())
                ->withInput();
        }
    }

    // Lista degli amministratori (solo per super admin)
    public function index()
    {
        if (!Auth::guard('admin')->check() || !Auth::guard('admin')->user()->isSuperAdmin()) {
            return redirect()->route('admin.dashboard')
                ->with('error', 'Solo i Super Admin possono visualizzare la lista degli amministratori.');
        }

        $admins = Admin::withTrashed()
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($admin) {
                return [
                    'id' => $admin->id,
                    'name' => $admin->name,
                    'email' => $admin->email,
                    'role' => $admin->role,
                    'is_super_admin' => $admin->is_super_admin,
                    'is_active' => $admin->is_active,
                    'created_at' => $admin->created_at->format('d/m/Y H:i'),
                    'deleted_at' => $admin->deleted_at ? $admin->deleted_at->format('d/m/Y H:i') : null,
                ];
            });

        return Inertia::render('Admin/AdminList', [
            'admins' => $admins,
            'current_admin' => [
                'id' => Auth::guard('admin')->user()->id,
                'is_super_admin' => Auth::guard('admin')->user()->isSuperAdmin(),
            ]
        ]);
    }

    // Attiva/Disattiva admin
    public function toggleStatus($id)
    {
        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin->isSuperAdmin()) {
            return response()->json(['error' => 'Non autorizzato'], 403);
        }

        $admin = Admin::findOrFail($id);
        
        // Impedisci di disattivare se stesso
        if ($admin->id === $currentAdmin->id) {
            return response()->json(['error' => 'Non puoi disattivare il tuo account'], 400);
        }

        $admin->is_active = !$admin->is_active;
        $admin->save();

        return response()->json([
            'success' => true,
            'message' => $admin->is_active ? 'Amministratore attivato' : 'Amministratore disattivato',
            'admin' => $admin
        ]);
    }

    // Soft delete admin
    public function destroy($id)
    {
        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin->isSuperAdmin()) {
            return redirect()->back()->with('error', 'Non autorizzato');
        }

        $admin = Admin::findOrFail($id);
        
        // Impedisci di eliminare se stesso
        if ($admin->id === $currentAdmin->id) {
            return redirect()->back()->with('error', 'Non puoi eliminare il tuo account');
        }

        $admin->delete();

        return redirect()->back()->with('success', 'Amministratore eliminato');
    }

    // Ripristina admin
    public function restore($id)
    {
        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin->isSuperAdmin()) {
            return redirect()->back()->with('error', 'Non autorizzato');
        }

        $admin = Admin::withTrashed()->findOrFail($id);
        $admin->restore();

        return redirect()->back()->with('success', 'Amministratore ripristinato');
    }

    // Modifica admin
    public function update(Request $request, $id)
    {
        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin->isSuperAdmin()) {
            return response()->json(['error' => 'Non autorizzato'], 403);
        }

        $admin = Admin::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:admins,email,' . $id,
            'role' => 'sometimes|in:admin,manager,editor',
            'is_super_admin' => 'sometimes|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $admin->update($request->only(['name', 'email', 'role', 'is_super_admin']));

        return response()->json([
            'success' => true,
            'message' => 'Amministratore aggiornato',
            'admin' => $admin
        ]);
    }
}