<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('contact_inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('surname');
            $table->string('email');
            $table->string('phone')->nullable();
            $table->string('subject');
            $table->text('message');
            $table->boolean('privacy_accepted');
            $table->string('language', 2)->default('it');
            $table->string('department')->default('info');
            $table->string('status')->default('new'); // new, read, replied, archived
            $table->string('source_ip')->nullable();
            $table->string('user_agent')->nullable();
            $table->json('metadata')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index(['created_at', 'status']);
            $table->index('department');
            $table->index('email');
            $table->fullText(['subject', 'message']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('contact_inquiries');
    }
};