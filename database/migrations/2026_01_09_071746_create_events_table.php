<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->date('date');
            $table->time('time');
            $table->string('location');
            $table->enum('type', ['concerto', 'matrimonio', 'degustazione', 'conferenza', 'workshop', 'festa', 'altro'])->default('concerto');
            $table->integer('max_attendees')->default(100);
            $table->decimal('price', 8, 2)->default(0);
            $table->foreignId('poster_id')->nullable()->constrained('event_posters')->nullOnDelete();
            $table->enum('status', ['bozza', 'pubblicato', 'cancellato', 'in_arrivo'])->default('bozza');
            $table->boolean('is_featured')->default(false);
            $table->json('metadata')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->foreignId('created_by')->constrained('users');
            $table->foreignId('updated_by')->nullable()->constrained('users');
            $table->timestamps();
            $table->softDeletes();
            
            // Indici per performance
            $table->index(['status', 'date']);
            $table->index('type');
            $table->index('is_featured');
            $table->index('published_at');
        });
    }

    public function down()
    {
        Schema::dropIfExists('events');
    }
};