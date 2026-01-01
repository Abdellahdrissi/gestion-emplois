<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('seances', function (Blueprint $table) {
    $table->id();
    $table->date('date');
    $table->time('heure_debut');
    $table->integer('duree');

    $table->foreignId('professeur_id')->constrained();
    $table->foreignId('groupe_id')->constrained();
    $table->foreignId('salle_id')->constrained();
    $table->foreignId('module_id')->constrained();

    $table->timestamps();
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('seances');
    }
};
