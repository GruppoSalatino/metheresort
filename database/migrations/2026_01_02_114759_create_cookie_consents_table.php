<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('cookie_consents', function (Blueprint $table) {
            $table->id();
            $table->string('session_id')->nullable();
            $table->enum('consent_type', ['all', 'selected', 'rejected']);
            $table->json('preferences');
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->string('page_url')->nullable();
            $table->timestamps();
            
            $table->index(['consent_type', 'created_at']);
            $table->index('session_id');
        });
    }

    public function down()
    {
        Schema::dropIfExists('cookie_consents');
    }
};