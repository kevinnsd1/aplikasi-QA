<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function index(): JsonResponse
    {
        $apps = Application::with('category')
            ->orderBy('id')
            ->get()
            ->map(fn (Application $app) => $this->format($app));

        return response()->json(['data' => $apps]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'categoryId' => ['required', 'string'],
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'pic' => ['nullable', 'string', 'max:255'],
        ]);

        $category = Category::where('code', $validated['categoryId'])
            ->when(ctype_digit($validated['categoryId']), fn ($q) => $q->orWhere('id', (int) $validated['categoryId']))
            ->firstOrFail();

        $nextNumber = (Application::max('id') ?? 0) + 1;
        $code = 'APP-'.str_pad((string) $nextNumber, 2, '0', STR_PAD_LEFT);
        while (Application::where('code', $code)->exists()) {
            $nextNumber++;
            $code = 'APP-'.str_pad((string) $nextNumber, 2, '0', STR_PAD_LEFT);
        }

        $app = Application::create([
            'code' => $code,
            'category_id' => $category->id,
            'name' => trim($validated['name']),
            'description' => trim($validated['description'] ?? ''),
            'pic' => isset($validated['pic']) ? trim($validated['pic']) : null,
        ]);

        $app->load('category');

        return response()->json(['data' => $this->format($app)], 201);
    }

    public function show(string $application): JsonResponse
    {
        $model = $this->findByCodeOrId($application);

        return response()->json(['data' => $this->format($model)]);
    }

    public function update(Request $request, string $application): JsonResponse
    {
        $model = $this->findByCodeOrId($application);

        $validated = $request->validate([
            'categoryId' => ['sometimes', 'required', 'string'],
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'pic' => ['nullable', 'string', 'max:255'],
        ]);

        if (isset($validated['categoryId'])) {
            $category = Category::where('code', $validated['categoryId'])
                ->when(ctype_digit($validated['categoryId']), fn ($q) => $q->orWhere('id', (int) $validated['categoryId']))
                ->firstOrFail();
            $model->category_id = $category->id;
        }

        if (isset($validated['name'])) {
            $model->name = trim($validated['name']);
        }
        if (array_key_exists('description', $validated)) {
            $model->description = trim($validated['description'] ?? '');
        }
        if (array_key_exists('pic', $validated)) {
            $model->pic = $validated['pic'] ? trim($validated['pic']) : null;
        }

        $model->save();
        $model->load('category');

        return response()->json(['data' => $this->format($model)]);
    }

    public function destroy(string $application): JsonResponse
    {
        $model = $this->findByCodeOrId($application);
        $model->delete();

        return response()->json(['message' => 'Aplikasi berhasil dihapus.']);
    }

    private function findByCodeOrId(string $identifier): Application
    {
        return Application::with('category')
            ->where('code', $identifier)
            ->when(ctype_digit($identifier), fn ($q) => $q->orWhere('id', (int) $identifier))
            ->firstOrFail();
    }

    private function format(Application $app): array
    {
        return [
            'id' => $app->code,
            'dbId' => $app->id,
            'categoryId' => $app->category?->code ?? '',
            'name' => $app->name,
            'description' => $app->description ?? '',
            'pic' => $app->pic,
        ];
    }
}

