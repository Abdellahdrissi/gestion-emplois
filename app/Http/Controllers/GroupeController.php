<?php

namespace App\Http\Controllers;

use App\Models\Groupe;
use Illuminate\Http\Request;

class GroupeController extends Controller
{
    public function index()
    {
        return Groupe::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required|unique:groupes'
        ]);

        return Groupe::create($request->all());
    }

    public function destroy($id)
    {
        Groupe::destroy($id);
        return response()->json(['message' => 'Groupe supprimé']);
    }
}
