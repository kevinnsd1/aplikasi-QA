<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\TestDoc;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class TestDocController extends Controller
{
    public function index(): JsonResponse
    {
        $docs = TestDoc::with('application')
            ->orderByDesc('tested_at')
            ->orderByDesc('id')
            ->get()
            ->map(fn (TestDoc $doc) => $this->format($doc));

        return response()->json(['data' => $docs]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'appId' => ['required', 'string'],
            'feature' => ['required', 'string', 'max:255'],
            'steps' => ['required', 'string'],
            'expectedResult' => ['required', 'string'],
            'actualResult' => ['required', 'string'],
            'status' => ['required', 'in:Pass,Fail'],
            'testedAt' => ['required', 'date'],
            'screenshotUrl' => ['nullable', 'string'],
        ]);

        $app = Application::where('code', $validated['appId'])
            ->when(ctype_digit($validated['appId']), fn ($q) => $q->orWhere('id', (int) $validated['appId']))
            ->firstOrFail();

        $nextNumber = (TestDoc::max('id') ?? 0) + 1;
        $code = 'TC-'.str_pad((string) $nextNumber, 3, '0', STR_PAD_LEFT);
        while (TestDoc::where('code', $code)->exists()) {
            $nextNumber++;
            $code = 'TC-'.str_pad((string) $nextNumber, 3, '0', STR_PAD_LEFT);
        }

        $screenshotUrl = $this->storeBase64Image($validated['screenshotUrl'] ?? null, 'screenshots');

        $doc = TestDoc::create([
            'code' => $code,
            'application_id' => $app->id,
            'feature' => trim($validated['feature']),
            'steps' => trim($validated['steps']),
            'expected_result' => trim($validated['expectedResult']),
            'actual_result' => trim($validated['actualResult']),
            'status' => $validated['status'],
            'tested_at' => $validated['testedAt'],
            'screenshot_url' => $screenshotUrl,
        ]);

        $doc->load('application');

        return response()->json(['data' => $this->format($doc)], 201);
    }

    public function show(string $testDoc): JsonResponse
    {
        $model = $this->findByCodeOrId($testDoc);

        return response()->json(['data' => $this->format($model)]);
    }

    public function update(Request $request, string $testDoc): JsonResponse
    {
        $model = $this->findByCodeOrId($testDoc);

        $validated = $request->validate([
            'appId' => ['sometimes', 'required', 'string'],
            'feature' => ['sometimes', 'required', 'string', 'max:255'],
            'steps' => ['sometimes', 'required', 'string'],
            'expectedResult' => ['sometimes', 'required', 'string'],
            'actualResult' => ['sometimes', 'required', 'string'],
            'status' => ['sometimes', 'required', 'in:Pass,Fail'],
            'testedAt' => ['sometimes', 'required', 'date'],
            'screenshotUrl' => ['nullable', 'string'],
        ]);

        if (isset($validated['appId'])) {
            $app = Application::where('code', $validated['appId'])
                ->when(ctype_digit($validated['appId']), fn ($q) => $q->orWhere('id', (int) $validated['appId']))
                ->firstOrFail();
            $model->application_id = $app->id;
        }

        if (isset($validated['feature'])) {
            $model->feature = trim($validated['feature']);
        }
        if (isset($validated['steps'])) {
            $model->steps = trim($validated['steps']);
        }
        if (isset($validated['expectedResult'])) {
            $model->expected_result = trim($validated['expectedResult']);
        }
        if (isset($validated['actualResult'])) {
            $model->actual_result = trim($validated['actualResult']);
        }
        if (isset($validated['status'])) {
            $model->status = $validated['status'];
        }
        if (isset($validated['testedAt'])) {
            $model->tested_at = $validated['testedAt'];
        }
        if (array_key_exists('screenshotUrl', $validated)) {
            $model->screenshot_url = $this->storeBase64Image($validated['screenshotUrl'], 'screenshots');
        }

        $model->save();
        $model->load('application');

        return response()->json(['data' => $this->format($model)]);
    }

    public function destroy(string $testDoc): JsonResponse
    {
        $model = $this->findByCodeOrId($testDoc);
        $model->delete();

        return response()->json(['message' => 'Dokumentasi testing berhasil dihapus.']);
    }

    private function findByCodeOrId(string $identifier): TestDoc
    {
        return TestDoc::with('application')
            ->where('code', $identifier)
            ->when(ctype_digit($identifier), fn ($q) => $q->orWhere('id', (int) $identifier))
            ->firstOrFail();
    }

    private function storeBase64Image(?string $value, string $directory): ?string
    {
        if (! $value) {
            return null;
        }

        if (preg_match('/^data:image\/(\w+);base64,/', $value, $matches)) {
            $extension = strtolower($matches[1]) === 'jpeg' ? 'jpg' : strtolower($matches[1]);
            $data = base64_decode(substr($value, strpos($value, ',') + 1));
            $path = $directory.'/'.Str::uuid().'.'.$extension;
            Storage::disk('public')->put($path, $data);

            return '/storage/'.$path;
        }

        return $value;
    }

    private function format(TestDoc $doc): array
    {
        $data = [
            'id' => $doc->code,
            'dbId' => $doc->id,
            'appId' => $doc->application?->code ?? '',
            'feature' => $doc->feature,
            'steps' => $doc->steps,
            'expectedResult' => $doc->expected_result,
            'actualResult' => $doc->actual_result,
            'status' => $doc->status,
            'testedAt' => $doc->tested_at?->format('Y-m-d') ?? '',
        ];

        if ($doc->screenshot_url) {
            $data['screenshotUrl'] = $doc->screenshot_url;
        }

        return $data;
    }
}
