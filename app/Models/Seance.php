<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Seance extends Model
{
    protected $fillable = [
        'date',
        'heure_debut',
        'duree',
        'professeur_id',
        'groupe_id',
        'salle_id',
        'module_id',
    ];
    public function professeur() {
    return $this->belongsTo(\App\Models\Professeur::class);
}

public function groupe() {
    return $this->belongsTo(\App\Models\Groupe::class);
}

public function salle() {
    return $this->belongsTo(\App\Models\Salle::class);
}

public function module() {
    return $this->belongsTo(\App\Models\Module::class);
}

}
