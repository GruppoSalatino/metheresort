<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->date('date');
            $table->time('time');
            $table->string('location');
            $table->enum('type', ['concerto', 'matrimonio', 'degustazione', 'conferenza', 'workshop', 'festa', 'altro'])->default('altro');
            $table->integer('max_attendees')->nullable()->default(100);
            $table->decimal('price', 8, 2)->nullable()->default(0.00);
            
            // RIMUOVI LE FOREIGN KEY DURANTE LA CREAZIONE
            $table->unsignedBigInteger('poster_id')->nullable();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            
            $table->enum('status', ['bozza', 'pubblicato', 'cancellato', 'in_arrivo'])->default('bozza');
            $table->boolean('is_featured')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->json('metadata')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            // Indexes (senza foreign keys ancora)
            $table->index(['date', 'status']);
            $table->index('poster_id');
            $table->index('created_by');
            $table->index('updated_by');
            $table->index('status');
            $table->index('is_featured');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};