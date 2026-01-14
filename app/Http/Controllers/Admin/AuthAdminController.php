<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class AuthAdminController extends Controller
{
    // ======================
    // SEZIONE LOGIN ADMIN
    // ======================
    
    // Mostra il form di login admin
    public function showLoginForm()
    {
        // Se l'admin è già autenticato, redirect alla dashboard
        if (Auth::guard('admin')->check()) {
            return redirect()->route('admin.dashboard');
        }
        
        // Verifica se esiste almeno un admin nel sistema
        $adminExists = Admin::count() > 0;
        
        if (!$adminExists) {
            // Se non ci sono admin, reindirizza alla creazione del primo admin
            return redirect()->route('admin.first.register')
                ->with('info', 'Nessun amministratore trovato. Crea il primo account amministratore.');
        }
        
        return Inertia::render('Admin/LoginAdmin');
    }

    // Login admin
    public function login(Request $request)
    {
        // Verifica se esiste almeno un admin
        $adminExists = Admin::count() > 0;
        if (!$adminExists) {
            return redirect()->route('admin.first.register')
                ->with('error', 'Nessun amministratore trovato. Crea il primo account amministratore.');
        }

        // Validazione dei campi
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $email = $request->email;
        $password = $request->password;

        // Trova l'admin prima del tentativo di login
        $admin = Admin::where('email', $email)->first();

        // Admin non trovato
        if (!$admin) {
            return back()->withErrors([
                'email' => "L'email non è corretta o l'account non esiste",
            ])->withInput($request->only('email'));
        }

        // Verifica se l'admin è attivo
        if (!$admin->is_active) {
            return back()->withErrors([
                'email' => 'Account disattivato. Contatta un super amministratore.',
            ])->withInput($request->only('email'));
        }

        // Tenta il login con le credenziali usando la guard 'admin'
        if (!Auth::guard('admin')->attempt([
            'email' => $email, 
            'password' => $password,
            'is_active' => true
        ], $request->filled('remember'))) {
            return back()->withErrors([
                'password' => 'La password è errata',
            ])->withInput($request->only('email'));
        }

        // Rigenera sessione per sicurezza
        $request->session()->regenerate();

        // Accesso riuscito, reindirizza al dashboard
        return redirect()
            ->route('admin.dashboard')
            ->with('success', 'Accesso eseguito con successo');
    }

    // Logout admin
    public function logout(Request $request)
    {
        Auth::guard('admin')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()
            ->route('admin.login')
            ->with('success', 'Logout eseguito con successo');
    }

    // ======================
    // SEZIONE CREAZIONE PRIMO ADMIN (pubblica)
    // ======================
    
    // Mostra form per creare il primo admin (PUBBLICA)
    public function showFirstRegisterForm()
    {
        // Se ci sono già admin, reindirizza al login
        if (Admin::count() > 0) {
            return redirect()->route('admin.login')
                ->with('info', 'Il primo amministratore è già stato creato.');
        }

        // Se un admin è già loggato, reindirizza alla dashboard
        if (Auth::guard('admin')->check()) {
            return redirect()->route('admin.dashboard');
        }

        return Inertia::render('Admin/RegisterAdmin', [
            'isFirstAdmin' => true,
            'message' => 'Crea il primo account amministratore per il sistema.'
        ]);
    }

    // Crea il primo admin (PUBBLICA)
    public function storeFirstAdmin(Request $request)
    {
        // Se ci sono già admin, impedisci la creazione
        if (Admin::count() > 0) {
            return redirect()->route('admin.login')
                ->with('error', 'Il primo amministratore è già stato creato.');
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:admins,email',
            'password' => 'required|string|min:8|confirmed',
        ], [
            'email.unique' => 'Questa email è già registrata.',
            'password.min' => 'La password deve essere di almeno 8 caratteri.',
            'password.confirmed' => 'Le password non corrispondono.',
        ]);

        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput()
                ->with('error', 'Errore di validazione. Controlla i dati inseriti.');
        }

        try {
            $admin = Admin::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'super_admin',
                'is_super_admin' => true,
                'is_active' => true,
            ]);

            // Log dell'attività
            \Log::info('Primo admin creato', [
                'admin_id' => $admin->id,
                'email' => $admin->email,
            ]);

            // Effettua il login automatico
            Auth::guard('admin')->login($admin);

            return redirect()->route('admin.dashboard')
                ->with('success', 'Primo amministratore creato con successo! Benvenuto nella dashboard.');

        } catch (\Exception $e) {
            \Log::error('Errore creazione primo admin', [
                'error' => $e->getMessage(),
                'request_data' => $request->except('password', 'password_confirmation')
            ]);
            
            return redirect()->back()
                ->with('error', 'Errore durante la creazione: ' . $e->getMessage())
                ->withInput();
        }
    }

    // ======================
    // SEZIONE REGISTRAZIONE NUOVI ADMIN (protetta)
    // ======================
    
    // Mostra form di registrazione per nuovi admin (PROTETTA)
    public function showNewRegisterForm()
    {
        // Verifica che l'admin sia autenticato
        if (!Auth::guard('admin')->check()) {
            return redirect()->route('admin.login')
                ->with('error', 'Devi effettuare il login per accedere a questa pagina.');
        }

        $currentAdmin = Auth::guard('admin')->user();
        
        // Verifica che sia super admin
        if (!$currentAdmin->is_super_admin) {
            return redirect()->route('admin.dashboard')
                ->with('error', 'Solo i Super Admin possono registrare nuovi amministratori.');
        }

        return Inertia::render('Admin/RegisterAdmin', [
            'isFirstAdmin' => false,
            'currentAdmin' => $currentAdmin
        ]);
    }

    // Registra nuovo admin (PROTETTA)
    public function storeNewAdmin(Request $request)
    {
        // Verifica che l'admin corrente sia autenticato
        if (!Auth::guard('admin')->check()) {
            return redirect()->route('admin.login')
                ->with('error', 'Devi effettuare il login per accedere a questa funzione.');
        }

        $currentAdmin = Auth::guard('admin')->user();
        
        // Verifica che sia super admin
        if (!$currentAdmin->is_super_admin) {
            return redirect()->route('admin.dashboard')
                ->with('error', 'Solo i Super Admin possono registrare nuovi amministratori.');
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:admins,email',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|in:super_admin,admin,manager,editor',
            'is_active' => 'boolean',
        ], [
            'email.unique' => 'Questa email è già registrata come amministratore.',
            'password.min' => 'La password deve essere di almeno 8 caratteri.',
            'password.confirmed' => 'Le password non corrispondono.',
        ]);

        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput()
                ->with('error', 'Errore di validazione. Controlla i dati inseriti.');
        }

        try {
            $admin = Admin::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => $request->role,
                'is_super_admin' => $request->role === 'super_admin',
                'is_active' => $request->boolean('is_active', true),
            ]);

            // Log dell'attività
            \Log::info('Nuovo admin registrato', [
                'by_admin_id' => $currentAdmin->id,
                'new_admin_id' => $admin->id,
                'email' => $admin->email,
                'role' => $admin->role,
            ]);

            return redirect()->route('admin.dashboard')
                ->with('success', 'Amministratore registrato con successo!');

        } catch (\Exception $e) {
            \Log::error('Errore registrazione admin', [
                'error' => $e->getMessage(),
                'by_admin_id' => $currentAdmin->id,
                'request_data' => $request->except('password', 'password_confirmation')
            ]);
            
            return redirect()->back()
                ->with('error', 'Errore durante la registrazione: ' . $e->getMessage())
                ->withInput();
        }
    }

    // ======================
    // GESTIONE LISTA ADMIN
    // ======================
    
    // Lista amministratori
    public function listAdmins()
    {
        if (!Auth::guard('admin')->check()) {
            return redirect()->route('admin.login');
        }

        $currentAdmin = Auth::guard('admin')->user();
        
        if (!$currentAdmin->is_super_admin) {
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
                    'role_label' => $this->getRoleLabel($admin->role),
                    'is_super_admin' => (bool) $admin->is_super_admin,
                    'is_active' => (bool) $admin->is_active,
                    'created_at' => $admin->created_at,
                    'updated_at' => $admin->updated_at,
                    'deleted_at' => $admin->deleted_at,
                ];
            });

        return Inertia::render('Admin/Admins/Index', [
            'admins' => $admins,
            'currentAdmin' => $currentAdmin
        ]);
    }

    // Attiva/Disattiva admin
    public function toggleAdminStatus($id)
    {
        if (!Auth::guard('admin')->check()) {
            return response()->json(['error' => 'Non autenticato'], 401);
        }

        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin->is_super_admin) {
            return response()->json(['error' => 'Non autorizzato'], 403);
        }

        $admin = Admin::findOrFail($id);
        
        // Impedisci di disattivare se stesso
        if ($admin->id === $currentAdmin->id) {
            return response()->json(['error' => 'Non puoi disattivare il tuo account'], 400);
        }

        $admin->is_active = !$admin->is_active;
        $admin->save();

        \Log::info('Stato admin cambiato', [
            'by_admin_id' => $currentAdmin->id,
            'admin_id' => $admin->id,
            'new_status' => $admin->is_active ? 'attivo' : 'disattivato'
        ]);

        return response()->json([
            'success' => true,
            'message' => $admin->is_active ? 'Amministratore attivato' : 'Amministratore disattivato',
            'admin' => $admin
        ]);
    }

    // Soft delete admin
    public function deleteAdmin($id)
    {
        if (!Auth::guard('admin')->check()) {
            return redirect()->route('admin.login')->with('error', 'Non autenticato');
        }

        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin->is_super_admin) {
            return redirect()->back()->with('error', 'Non autorizzato');
        }

        $admin = Admin::findOrFail($id);
        
        // Impedisci di eliminare se stesso
        if ($admin->id === $currentAdmin->id) {
            return redirect()->back()->with('error', 'Non puoi eliminare il tuo account');
        }

        $admin->delete();

        \Log::info('Admin eliminato (soft delete)', [
            'by_admin_id' => $currentAdmin->id,
            'admin_id' => $admin->id,
            'email' => $admin->email
        ]);

        return redirect()->back()->with('success', 'Amministratore eliminato');
    }

    // Ripristina admin
    public function restoreAdmin($id)
    {
        if (!Auth::guard('admin')->check()) {
            return redirect()->route('admin.login')->with('error', 'Non autenticato');
        }

        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin->is_super_admin) {
            return redirect()->back()->with('error', 'Non autorizzato');
        }

        $admin = Admin::withTrashed()->findOrFail($id);
        $admin->restore();

        \Log::info('Admin ripristinato', [
            'by_admin_id' => $currentAdmin->id,
            'admin_id' => $admin->id,
            'email' => $admin->email
        ]);

        return redirect()->back()->with('success', 'Amministratore ripristinato');
    }

    // Modifica admin
    public function updateAdmin(Request $request, $id)
    {
        if (!Auth::guard('admin')->check()) {
            return response()->json(['error' => 'Non autenticato'], 401);
        }

        $currentAdmin = Auth::guard('admin')->user();
        if (!$currentAdmin->is_super_admin) {
            return response()->json(['error' => 'Non autorizzato'], 403);
        }

        $admin = Admin::findOrFail($id);
        
        // Impedisci di modificare se stesso se stai cambiando il ruolo
        if ($admin->id === $currentAdmin->id && $request->has('role')) {
            return response()->json(['error' => 'Non puoi modificare il tuo ruolo'], 400);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:admins,email,' . $id,
            'role' => 'sometimes|in:super_admin,admin,manager,editor',
            'is_active' => 'sometimes|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $data = $request->only(['name', 'email', 'role', 'is_active']);
        
        // Se il ruolo è super_admin, imposta anche is_super_admin
        if (isset($data['role'])) {
            $data['is_super_admin'] = $data['role'] === 'super_admin';
        }

        $admin->update($data);

        \Log::info('Admin aggiornato', [
            'by_admin_id' => $currentAdmin->id,
            'admin_id' => $admin->id,
            'changes' => $data
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Amministratore aggiornato',
            'admin' => $admin
        ]);
    }

    // ======================
    // HELPER FUNCTIONS
    // ======================
    
    /**
     * Ottiene l'etichetta del ruolo admin
     */
    private function getRoleLabel($role)
    {
        $roles = [
            'super_admin' => 'Super Admin',
            'admin' => 'Amministratore',
            'manager' => 'Manager',
            'editor' => 'Editor'
        ];
        
        return $roles[$role] ?? ucfirst($role);
    }
}