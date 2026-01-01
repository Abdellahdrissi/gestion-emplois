<?php

namespace App\Http\Controllers;

use App\Models\Seance;
use Illuminate\Http\Request;

class SeanceController extends Controller
{
    // READ
    public function index()
    {
        return Seance::with(['professeur','groupe','salle','module'])->get();
    }

    // CREATE (déjà fait)
    public function store(Request $request)
    {
        $request->validate([
            'date' => 'required|date',
            'heure_debut' => 'required',
            'duree' => 'required|integer',
            'professeur_id' => 'required|exists:professeurs,id',
            'groupe_id' => 'required|exists:groupes,id',
            'salle_id' => 'required|exists:salles,id',
            'module_id' => 'required|exists:modules,id',
        ]);

        $conflict = Seance::where('date', $request->date)
            ->where('heure_debut', $request->heure_debut)
            ->where(function ($q) use ($request) {
                $q->where('salle_id', $request->salle_id)
                  ->orWhere('professeur_id', $request->professeur_id)
                  ->orWhere('groupe_id', $request->groupe_id);
            })
            ->exists();

        if ($conflict) {
            return response()->json(['message' => 'Conflit détecté'], 409);
        }

        return Seance::create($request->all());
    }

    // UPDATE
    public function update(Request $request, $id)
    {
        $seance = Seance::findOrFail($id);
        $seance->update($request->all());
        return $seance;
    }

    // DELETE
    public function destroy($id)
    {
        Seance::destroy($id);
        return response()->json(['message' => 'Séance supprimée']);
    }
}
