<?php

namespace App\Http\Controllers;

use App\Models\Professeur;
use Illuminate\Http\Request;

class ProfesseurController extends Controller
{
    public function index()
    {
        return Professeur::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required',
            'email' => 'required|email|unique:professeurs'
        ]);

        return Professeur::create($request->all());
    }

    public function update(Request $request, $id)
    {
        $prof = Professeur::findOrFail($id);
        $prof->update($request->all());
        return $prof;
    }

    public function destroy($id)
    {
        Professeur::destroy($id);
        return response()->json(['message' => 'Professeur supprimé']);
    }
}

