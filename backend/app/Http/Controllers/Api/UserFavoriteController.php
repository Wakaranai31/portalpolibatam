<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserFavorite;
use Illuminate\Http\Request;

class UserFavoriteController extends Controller
{
    public function index(Request $request)
    {
        $favorites = UserFavorite::where('user_id', $request->user()->id)
            ->with(['service.division', 'category'])
            ->get();

        return response()->json($favorites);
    }

    public function toggle(Request $request)
    {
        $validated = $request->validate([
            'service_id'  => 'required|exists:services,id',
            'category_id' => 'nullable|exists:user_categories,id',
        ]);

        $user = $request->user();

        $existing = UserFavorite::where('user_id', $user->id)
            ->where('service_id', $validated['service_id'])
            ->first();

        if ($existing) {
            $existing->delete();
            return response()->json(['message' => 'Removed from favorites', 'is_favorited' => false]);
        }

        $favorite = UserFavorite::create([
            'user_id'     => $user->id,
            'service_id'  => $validated['service_id'],
            'category_id' => $validated['category_id'] ?? null,
        ]);

        return response()->json([
            'message'      => 'Added to favorites',
            'is_favorited' => true,
            'favorite'     => $favorite->load('service.division'),
        ], 201);
    }

    public function updateCategory(Request $request, UserFavorite $favorite)
    {
        if ($favorite->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'category_id' => 'nullable|exists:user_categories,id',
        ]);

        $favorite->update(['category_id' => $validated['category_id']]);

        return response()->json([
            'message'  => 'Favorite category updated',
            'favorite' => $favorite->fresh()->load('service.division', 'category'),
        ]);
    }

    public function destroy(Request $request, UserFavorite $favorite)
    {
        if ($favorite->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $favorite->delete();

        return response()->json(['message' => 'Removed from favorites']);
    }
}
