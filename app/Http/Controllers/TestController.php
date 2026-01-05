<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class TestController extends Controller
{
    public function testCookie(Request $request)
    {
        Log::info('=== TEST CONTROLLER CALLED ===');
        
        try {
            // Prova a fare qualcosa di semplice
            Log::info('Test 1: Session ID = ' . session()->getId());
            Log::info('Test 2: User Agent = ' . ($request->userAgent() ?? 'NULL'));
            
            // Prova a fare una query semplice
            $count = DB::table('cookie_consents')->count();
            Log::info('Test 3: Count records = ' . $count);
            
            // Prova a inserire un record
            $data = [
                'session_id' => 'test-' . time(),
                'consent_type' => 'test',
                'preferences' => json_encode(['test' => true]),
                'user_agent' => 'Test Agent',
                'browser' => 'Test',
                'device_type' => 'Test',
                'created_at' => now(),
                'updated_at' => now(),
            ];
            
            $id = DB::table('cookie_consents')->insertGetId($data);
            Log::info('Test 4: Inserted record ID = ' . $id);
            
            return response()->json([
                'success' => true,
                'message' => 'Test completato',
                'count' => $count,
                'new_id' => $id
            ]);
            
        } catch (\Exception $e) {
            Log::error('Test error: ' . $e->getMessage());
            Log::error('Trace: ' . $e->getTraceAsString());
            
            return response()->json([
                'success' => false,
                'message' => 'Test failed: ' . $e->getMessage(),
                'error' => $e->getTraceAsString()
            ], 500);
        }
    }
    
    public function testTable(Request $request)
    {
        try {
            // Verifica se la tabella esiste
            $tableExists = \Schema::hasTable('cookie_consents');
            
            if (!$tableExists) {
                return response()->json([
                    'success' => false,
                    'message' => 'La tabella cookie_consents non esiste'
                ]);
            }
            
            // Verifica la struttura della tabella
            $columns = \Schema::getColumnListing('cookie_consents');
            
            return response()->json([
                'success' => true,
                'table_exists' => $tableExists,
                'columns' => $columns,
                'count' => DB::table('cookie_consents')->count()
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error: ' . $e->getMessage()
            ], 500);
        }
    }
}