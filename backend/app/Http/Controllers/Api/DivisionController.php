<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Division;
use Illuminate\Http\Request;

class DivisionController extends Controller
{
    public function index(Request $request)
    {
        $query = Division::withCount('services');

        if ($request->has('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        $query = $query->orderBy('name');

        if ($request->has('paginate')) {
            return response()->json($query->paginate($request->input('per_page', 15)));
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $division = Division::create($validated);

        return response()->json([
            'message'  => 'Division created successfully',
            'division' => $division,
        ], 201);
    }

    public function show(Division $division)
    {
        return response()->json($division->load('services'));
    }

    public function update(Request $request, Division $division)
    {
        $validated = $request->validate([
            'name'        => 'sometimes|string|max:255',
            'description' => 'nullable|string',
        ]);

        $division->update($validated);

        return response()->json([
            'message'  => 'Division updated successfully',
            'division' => $division,
        ]);
    }

    public function destroy(Division $division)
    {
        $division->delete();

        return response()->json(['message' => 'Division deleted successfully']);
    }
}
