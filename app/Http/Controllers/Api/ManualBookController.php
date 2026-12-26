<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\ManualBook;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ManualBookController extends Controller
{
    public function index(): JsonResponse
    {
        $books = ManualBook::with('application')
            ->orderByDesc('updated_date')
            ->orderByDesc('id')
            ->get()
            ->map(fn (ManualBook $book) => $this->format($book));

        return response()->json(['data' => $books]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'appId' => ['required', 'string'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'version' => ['required', 'string', 'max:50'],
            'updatedAt' => ['required', 'date'],
            'coverUrl' => ['nullable', 'string'],
            'pdfName' => ['required', 'string', 'max:255'],
            'pdfUrl' => ['nullable', 'string'],
        ]);

        $app = Application::where('code', $validated['appId'])
            ->when(ctype_digit($validated['appId']), fn ($q) => $q->orWhere('id', (int) $validated['appId']))
            ->firstOrFail();

        $nextNumber = (ManualBook::max('id') ?? 0) + 1;
        $code = 'MB-'.str_pad((string) $nextNumber, 3, '0', STR_PAD_LEFT);
        while (ManualBook::where('code', $code)->exists()) {
            $nextNumber++;
            $code = 'MB-'.str_pad((string) $nextNumber, 3, '0', STR_PAD_LEFT);
        }

        $coverUrl = $this->storeBase64File($validated['coverUrl'] ?? null, 'covers', 'image');
        $pdfUrl = $this->storeBase64File($validated['pdfUrl'] ?? null, 'manual-books', 'pdf');

        if ($pdfUrl && str_starts_with($pdfUrl, 'blob:')) {
            $pdfUrl = null;
        }

        $book = ManualBook::create([
            'code' => $code,
            'application_id' => $app->id,
            'title' => trim($validated['title']),
            'description' => trim($validated['description'] ?? '-'),
            'version' => trim($validated['version']),
            'updated_date' => $validated['updatedAt'],
            'cover_url' => $coverUrl,
            'pdf_name' => trim($validated['pdfName']),
            'pdf_url' => $pdfUrl,
        ]);

        $book->load('application');

        return response()->json(['data' => $this->format($book)], 201);
    }

    public function show(string $manualBook): JsonResponse
    {
        $model = $this->findByCodeOrId($manualBook);

        return response()->json(['data' => $this->format($model)]);
    }

    public function update(Request $request, string $manualBook): JsonResponse
    {
        $model = $this->findByCodeOrId($manualBook);

        $validated = $request->validate([
            'appId' => ['sometimes', 'required', 'string'],
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'version' => ['sometimes', 'required', 'string', 'max:50'],
            'updatedAt' => ['sometimes', 'required', 'date'],
            'coverUrl' => ['nullable', 'string'],
            'pdfName' => ['sometimes', 'required', 'string', 'max:255'],
            'pdfUrl' => ['nullable', 'string'],
        ]);

        if (isset($validated['appId'])) {
            $app = Application::where('code', $validated['appId'])
                ->when(ctype_digit($validated['appId']), fn ($q) => $q->orWhere('id', (int) $validated['appId']))
                ->firstOrFail();
            $model->application_id = $app->id;
        }
        if (isset($validated['title'])) {
            $model->title = trim($validated['title']);
        }
        if (array_key_exists('description', $validated)) {
            $model->description = trim($validated['description'] ?? '-');
        }
        if (isset($validated['version'])) {
            $model->version = trim($validated['version']);
        }
        if (isset($validated['updatedAt'])) {
            $model->updated_date = $validated['updatedAt'];
        }
        if (array_key_exists('coverUrl', $validated)) {
            $model->cover_url = $this->storeBase64File($validated['coverUrl'], 'covers', 'image');
        }
        if (isset($validated['pdfName'])) {
            $model->pdf_name = trim($validated['pdfName']);
        }
        if (array_key_exists('pdfUrl', $validated)) {
            $pdfUrl = $this->storeBase64File($validated['pdfUrl'], 'manual-books', 'pdf');
            $model->pdf_url = ($pdfUrl && str_starts_with($pdfUrl, 'blob:')) ? null : $pdfUrl;
        }

        $model->save();
        $model->load('application');

        return response()->json(['data' => $this->format($model)]);
    }

    public function destroy(string $manualBook): JsonResponse
    {
        $model = $this->findByCodeOrId($manualBook);
        $model->delete();

        return response()->json(['message' => 'Manual book berhasil dihapus.']);
    }

    private function findByCodeOrId(string $identifier): ManualBook
    {
        return ManualBook::with('application')
            ->where('code', $identifier)
            ->when(ctype_digit($identifier), fn ($q) => $q->orWhere('id', (int) $identifier))
            ->firstOrFail();
    }

    private function storeBase64File(?string $value, string $directory, string $type): ?string
    {
        if (! $value) {
            return null;
        }

        if ($type === 'image' && preg_match('/^data:image\/(\w+);base64,/', $value, $matches)) {
            $extension = strtolower($matches[1]) === 'jpeg' ? 'jpg' : strtolower($matches[1]);
            $data = base64_decode(substr($value, strpos($value, ',') + 1));
            $path = $directory.'/'.Str::uuid().'.'.$extension;
            Storage::disk('public')->put($path, $data);

            return '/storage/'.$path;
        }

        if ($type === 'pdf' && preg_match('/^data:application\/pdf;base64,/', $value)) {
            $data = base64_decode(substr($value, strpos($value, ',') + 1));
            $path = $directory.'/'.Str::uuid().'.pdf';
            Storage::disk('public')->put($path, $data);

            return '/storage/'.$path;
        }

        return $value;
    }

    private function format(ManualBook $book): array
    {
        $data = [
            'id' => $book->code,
            'dbId' => $book->id,
            'appId' => $book->application?->code ?? '',
            'title' => $book->title,
            'description' => $book->description ?? '',
            'version' => $book->version,
            'updatedAt' => $book->updated_date?->format('Y-m-d') ?? '',
            'pdfName' => $book->pdf_name,
        ];

        if ($book->cover_url) {
            $data['coverUrl'] = $book->cover_url;
        }
        if ($book->pdf_url) {
            $data['pdfUrl'] = $book->pdf_url;
        }

        return $data;
    }
}

