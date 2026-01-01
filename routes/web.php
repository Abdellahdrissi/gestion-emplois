<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProfesseurController;
use App\Http\Controllers\GroupeController;
use App\Http\Controllers\SalleController;
use App\Http\Controllers\ModuleController;
use App\Http\Controllers\SeanceController;
use App\Http\Middleware\VerifyCsrfToken;


Route::get('/professeurs', [ProfesseurController::class, 'index']);
Route::post('/professeurs', [ProfesseurController::class, 'store'])
    ->withoutMiddleware([VerifyCsrfToken::class]);

Route::put('/professeurs/{id}', [ProfesseurController::class, 'update'])
    ->withoutMiddleware([VerifyCsrfToken::class]);

Route::delete('/professeurs/{id}', [ProfesseurController::class, 'destroy'])
    ->withoutMiddleware([VerifyCsrfToken::class]);
// Même principe pour groupes, salles, modules, seances
Route::get('/groupes', [GroupeController::class, 'index']);
Route::post('/groupes', [GroupeController::class, 'store'])
    ->withoutMiddleware([VerifyCsrfToken::class]);
Route::delete('/groupes/{id}', [GroupeController::class, 'destroy'])
    ->withoutMiddleware([VerifyCsrfToken::class]);

Route::get('/salles', [SalleController::class, 'index']);
Route::post('/salles', [SalleController::class, 'store'])
    ->withoutMiddleware([VerifyCsrfToken::class]);

Route::put('/salles/{id}', [SalleController::class, 'update'])
    ->withoutMiddleware([VerifyCsrfToken::class]);

Route::delete('/salles/{id}', [SalleController::class, 'destroy'])
    ->withoutMiddleware([VerifyCsrfToken::class]);

Route::get('/modules', [ModuleController::class, 'index']);
Route::post('/modules', [ModuleController::class, 'store'])
    ->withoutMiddleware([VerifyCsrfToken::class]);
Route::delete('/modules/{id}', [ModuleController::class, 'destroy'])
    ->withoutMiddleware([VerifyCsrfToken::class]);

Route::get('/seances', [SeanceController::class, 'index']);
Route::post('/seances', [SeanceController::class, 'store'])
    ->withoutMiddleware([VerifyCsrfToken::class]);
Route::put('/seances/{id}', [SeanceController::class, 'update']);
Route::delete('/seances/{id}', [SeanceController::class, 'destroy']);
Route::get('/seances', function () {
    return \App\Models\Seance::with([
        'professeur',
        'groupe',
        'salle',
        'module'
    ])->orderBy('date')->orderBy('heure_debut')->get();
});
Route::get('/planning', function () {
    return \App\Models\Seance::with([
        'professeur',
        'groupe',
        'salle',
        'module'
    ])
    ->orderBy('date')
    ->orderBy('heure_debut')
    ->get();
});


Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');