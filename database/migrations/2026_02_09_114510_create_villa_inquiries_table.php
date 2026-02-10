<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('villa_inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('villa_name'); // malvasia, negroamaro, ecc.
            $table->string('villa_slug'); // slug per identificare
            $table->string('name');
            $table->string('surname');
            $table->string('email');
            $table->string('phone')->nullable();
            $table->date('checkin_date')->nullable();
            $table->date('checkout_date')->nullable();
            $table->text('message');
            $table->boolean('privacy_accepted');
            $table->string('language', 2)->default('it');
            $table->string('status')->default('new'); // new, read, replied, archived
            $table->string('source_ip')->nullable();
            $table->string('user_agent')->nullable();
            $table->json('metadata')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index(['villa_slug', 'created_at']);
            $table->index('status');
            $table->index('email');
        });
    }

    public function down()
    {
        Schema::dropIfExists('villa_inquiries');
    }
};