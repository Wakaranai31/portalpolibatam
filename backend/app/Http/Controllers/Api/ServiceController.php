<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index(Request $request)
    {
        $query = Service::with('division')->withCount('favorites');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->has('division_id')) {
            $query->where('division_id', $request->division_id);
        }

        if ($request->has('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        $query = $query->orderBy('name');

        if ($request->has('paginate')) {
            return response()->json($query->paginate($request->input('per_page', 15)));
        }

        return response()->json($query->get());
    }

    public function show(Service $service)
    {
        return response()->json($service->load('division')->loadCount('favorites'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'division_id' => 'required|exists:divisions,id',
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'url'         => 'required|url|max:500',
            'is_active'   => 'sometimes|boolean',
        ]);

        $service = Service::create($validated);

        return response()->json([
            'message' => 'Service created successfully',
            'service' => $service->load('division'),
        ], 201);
    }

    public function update(Request $request, Service $service)
    {
        $validated = $request->validate([
            'division_id' => 'sometimes|exists:divisions,id',
            'name'        => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'url'         => 'sometimes|url|max:500',
            'is_active'   => 'sometimes|boolean',
        ]);

        $service->update($validated);

        return response()->json([
            'message' => 'Service updated successfully',
            'service' => $service->fresh()->load('division'),
        ]);
    }

    public function destroy(Service $service)
    {
        $service->delete();

        return response()->json(['message' => 'Service deleted successfully']);
    }
}
