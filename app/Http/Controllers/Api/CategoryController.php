<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(): JsonResponse
    {
        $categories = Category::orderBy('id')->get()->map(fn (Category $c) => $this->format($c));

        return response()->json(['data' => $categories]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
        ]);

        $nextNumber = (Category::max('id') ?? 0) + 1;
        $code = 'cat-'.$nextNumber;
        while (Category::where('code', $code)->exists()) {
            $nextNumber++;
            $code = 'cat-'.$nextNumber;
        }

        $category = Category::create([
            'code' => $code,
            'name' => trim($validated['name']),
            'description' => trim($validated['description'] ?? ''),
        ]);

        return response()->json(['data' => $this->format($category)], 201);
    }

    public function show(string $category): JsonResponse
    {
        $model = $this->findByCodeOrId($category);

        return response()->json(['data' => $this->format($model)]);
    }

    public function update(Request $request, string $category): JsonResponse
    {
        $model = $this->findByCodeOrId($category);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
        ]);

        $model->update([
            'name' => isset($validated['name']) ? trim($validated['name']) : $model->name,
            'description' => array_key_exists('description', $validated)
                ? trim($validated['description'] ?? '')
                : $model->description,
        ]);

        return response()->json(['data' => $this->format($model)]);
    }

    public function destroy(string $category): JsonResponse
    {
        $model = $this->findByCodeOrId($category);
        $model->delete();

        return response()->json(['message' => 'Kategori berhasil dihapus.']);
    }

    private function findByCodeOrId(string $identifier): Category
    {
        return Category::where('code', $identifier)
            ->when(ctype_digit($identifier), fn ($q) => $q->orWhere('id', (int) $identifier))
            ->firstOrFail();
    }

    private function format(Category $category): array
    {
        return [
            'id' => $category->code,
            'dbId' => $category->id,
            'name' => $category->name,
            'description' => $category->description ?? '',
        ];
    }
}

