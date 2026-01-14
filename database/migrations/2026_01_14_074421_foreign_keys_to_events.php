<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Assicurati che tutte le tabelle esistano prima di aggiungere foreign keys
        Schema::table('events', function (Blueprint $table) {
            // Aggiungi foreign key per poster_id
            if (Schema::hasTable('event_posters')) {
                $table->foreign('poster_id')
                    ->references('id')
                    ->on('event_posters')
                    ->onDelete('set null');
            }
            
            // Aggiungi foreign key per created_by (riferimento a users)
            if (Schema::hasTable('users')) {
                $table->foreign('created_by')
                    ->references('id')
                    ->on('users')
                    ->onDelete('set null');
            }
            
            // Aggiungi foreign key per updated_by (riferimento a users)
            if (Schema::hasTable('users')) {
                $table->foreign('updated_by')
                    ->references('id')
                    ->on('users')
                    ->onDelete('set null');
            }
        });
    }

    public function down(): void
    {
        Schema::table('events', function (Blueprint $table) {
            // Rimuovi le foreign keys
            $table->dropForeign(['poster_id']);
            $table->dropForeign(['created_by']);
            $table->dropForeign(['updated_by']);
        });
    }
};