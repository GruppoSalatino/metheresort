<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class CookieConsentController extends Controller
{
    public function track(Request $request)
    {
        // Disabilita CSRF per API se necessario (solo per testing)
        // $this->middleware('api')->except(['track']);
        
        Log::info('CookieConsentController chiamato su: ' . $request->path());
        
        try {
            // Controlla se la tabella esiste
            if (!Schema::hasTable('cookie_consents')) {
                Log::error('Tabella cookie_consents non trovata!');
                
                // Crea la tabella se non esiste (solo per emergenza)
                $this->createTableIfNotExists();
            }
            
            // Accetta sia JSON che FormData
            $consentType = $request->input('consent_type');
            $preferences = $request->input('preferences');
            $pageUrl = $request->input('page_url', $request->header('referer', '/'));
            
            // Se preferences è una stringa JSON, decodificala
            if (is_string($preferences)) {
                $preferences = json_decode($preferences, true) ?? [];
            }
            
            // Validazione minima
            if (!$consentType || !in_array($consentType, ['all', 'selected', 'rejected'])) {
                return response()->json([
                    'success' => false,
                    'message' => 'Tipo di consenso non valido'
                ], 400);
            }
            
            // Prepara i dati
            $data = [
                'session_id' => session()->getId(),
                'consent_type' => $consentType,
                'preferences' => json_encode($preferences ?? []),
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent() ?? 'Unknown',
                'page_url' => $pageUrl,
                'created_at' => now(),
                'updated_at' => now(),
            ];
            
            Log::info('Salvataggio cookie consent:', $data);
            
            // Inserimento diretto
            $id = DB::table('cookie_consents')->insertGetId($data);
            
            Log::info('Record salvato con ID: ' . $id);
            
            return response()->json([
                'success' => true,
                'message' => 'Consenso salvato',
                'consent_id' => $id,
                'record_count' => DB::table('cookie_consents')->count()
            ]);
            
        } catch (\Exception $e) {
            Log::error('ERRORE CookieConsentController: ' . $e->getMessage());
            Log::error('Trace: ' . $e->getTraceAsString());
            
            return response()->json([
                'success' => false,
                'message' => 'Errore interno: ' . (config('app.debug') ? $e->getMessage() : 'Riprova più tardi'),
                'debug' => config('app.debug') ? [
                    'error' => $e->getMessage(),
                    'line' => $e->getLine(),
                    'file' => $e->getFile()
                ] : null
            ], 500);
        }
    }
    
    private function createTableIfNotExists()
    {
        if (!Schema::hasTable('cookie_consents')) {
            Schema::create('cookie_consents', function ($table) {
                $table->id();
                $table->string('session_id')->nullable();
                $table->enum('consent_type', ['all', 'selected', 'rejected']);
                $table->text('preferences')->nullable(); // Usa TEXT invece di JSON
                $table->string('ip_address', 45)->nullable();
                $table->text('user_agent')->nullable();
                $table->string('page_url')->nullable();
                $table->timestamps();
                
                $table->index('session_id');
                $table->index('created_at');
            });
            
            Log::info('Tabella cookie_consents creata automaticamente');
        }
    }
}