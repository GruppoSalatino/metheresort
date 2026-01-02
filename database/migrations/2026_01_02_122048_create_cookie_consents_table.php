<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (!Schema::hasTable('cookie_consents')) {
            Schema::create('cookie_consents', function (Blueprint $table) {
                $table->id();
                $table->string('session_id')->nullable()->index();
                $table->enum('consent_type', ['all', 'selected', 'rejected']);
                $table->json('preferences')->nullable();
                $table->string('ip_address', 45)->nullable();
                $table->text('user_agent')->nullable();
                $table->string('page_url')->nullable();
                $table->timestamps();
                
                // Indici per performance
                $table->index(['consent_type', 'created_at']);
                $table->index('created_at');
                $table->index('session_id');
            });
            
            \Log::info('Tabella cookie_consents creata con successo');
        }
    }

    public function down()
    {
        Schema::dropIfExists('cookie_consents');
    }
};