<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserCustomLink;
use Illuminate\Http\Request;

class UserCustomLinkController extends Controller
{
    public function index(Request $request)
    {
        $links = UserCustomLink::where('user_id', $request->user()->id)
            ->with('category')
            ->get();

        return response()->json($links);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'url'         => 'required|url|max:500',
            'category_id' => 'nullable|exists:user_categories,id',
        ]);

        $link = UserCustomLink::create([
            'user_id'     => $request->user()->id,
            'name'        => $validated['name'],
            'url'         => $validated['url'],
            'category_id' => $validated['category_id'] ?? null,
        ]);

        return response()->json([
            'message' => 'Custom link created successfully',
            'link'    => $link->load('category'),
        ], 201);
    }

    public function update(Request $request, UserCustomLink $customLink)
    {
        if ($customLink->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'name'        => 'sometimes|string|max:255',
            'url'         => 'sometimes|url|max:500',
            'category_id' => 'nullable|exists:user_categories,id',
        ]);

        $customLink->update($validated);

        return response()->json([
            'message' => 'Custom link updated successfully',
            'link'    => $customLink->fresh()->load('category'),
        ]);
    }

    public function destroy(Request $request, UserCustomLink $customLink)
    {
        if ($customLink->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $customLink->delete();

        return response()->json(['message' => 'Custom link deleted successfully']);
    }
}
