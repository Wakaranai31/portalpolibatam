<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DivisionController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\UserCategoryController;
use App\Http\Controllers\Api\UserCustomLinkController;
use App\Http\Controllers\Api\UserFavoriteController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);

    // Services (read-only for users)
    Route::get('/services', [ServiceController::class, 'index']);
    Route::get('/services/{service}', [ServiceController::class, 'show']);

    // Divisions (read-only for users)
    Route::get('/divisions', [DivisionController::class, 'index']);

    // Favorites
    Route::get('/favorites', [UserFavoriteController::class, 'index']);
    Route::post('/favorites', [UserFavoriteController::class, 'toggle']);
    Route::put('/favorites/{favorite}', [UserFavoriteController::class, 'updateCategory']);
    Route::delete('/favorites/{favorite}', [UserFavoriteController::class, 'destroy']);

    // User Categories
    Route::apiResource('categories', UserCategoryController::class)->except(['show']);

    // User Custom Links
    Route::apiResource('custom-links', UserCustomLinkController::class)->except(['show']);

    /*
    |--------------------------------------------------------------------------
    | Admin Routes
    |--------------------------------------------------------------------------
    */
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/stats', [AdminController::class, 'stats']);
        Route::get('/users', [AdminController::class, 'users']);
        Route::delete('/users/{user}', [AdminController::class, 'destroyUser']);
        Route::put('/users/{user}/role', [AdminController::class, 'updateUserRole']);

        // Admin CRUD for services
        Route::post('/services', [ServiceController::class, 'store']);
        Route::put('/services/{service}', [ServiceController::class, 'update']);
        Route::delete('/services/{service}', [ServiceController::class, 'destroy']);

        // Admin CRUD for divisions
        Route::post('/divisions', [DivisionController::class, 'store']);
        Route::put('/divisions/{division}', [DivisionController::class, 'update']);
        Route::delete('/divisions/{division}', [DivisionController::class, 'destroy']);
    });
});
