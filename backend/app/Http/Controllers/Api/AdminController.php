<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Division;
use App\Models\Service;
use App\Models\User;
use App\Models\UserFavorite;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function stats()
    {
        $totalUsers    = User::where('role', 'user')->count();
        $totalServices = Service::count();
        $totalDivisions = Division::count();

        $topFavorited = Service::withCount('favorites')
            ->orderByDesc('favorites_count')
            ->limit(10)
            ->get();

        return response()->json([
            'total_users'     => $totalUsers,
            'total_services'  => $totalServices,
            'total_divisions' => $totalDivisions,
            'top_favorited'   => $topFavorited,
        ]);
    }

    public function users(Request $request)
    {
        $query = User::query();

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('username', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        return response()->json($query->orderBy('created_at', 'desc')->paginate(20));
    }

    public function destroyUser(User $user)
    {
        if ($user->isAdmin()) {
            return response()->json(['message' => 'Cannot delete admin user'], 403);
        }

        $user->delete();

        return response()->json(['message' => 'User deleted successfully']);
    }

    public function updateUserRole(Request $request, User $user)
    {
        $validated = $request->validate([
            'role' => 'required|in:admin,user',
        ]);

        $user->update(['role' => $validated['role']]);

        return response()->json([
            'message' => 'User role updated successfully',
            'user'    => $user,
        ]);
    }
}
