<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\Bug;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BugController extends Controller
{
    public function index(): JsonResponse
    {
        $bugs = Bug::with('application')
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->get()
            ->map(fn (Bug $bug) => $this->format($bug));

        return response()->json(['data' => $bugs]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'appId' => ['required', 'string'],
            'title' => ['required', 'string', 'max:255'],
            'priority' => ['required', 'in:Critical,High,Medium,Low'],
            'status' => ['required', 'in:Open,In Progress,Solved'],
            'deadline' => ['required', 'date'],
        ]);

        $app = Application::where('code', $validated['appId'])
            ->when(ctype_digit($validated['appId']), fn ($q) => $q->orWhere('id', (int) $validated['appId']))
            ->firstOrFail();

        $nextNumber = 100 + (Bug::max('id') ?? 0) + 1;
        $code = 'BUG-'.$nextNumber;
        while (Bug::where('code', $code)->exists()) {
            $nextNumber++;
            $code = 'BUG-'.$nextNumber;
        }

        $bug = Bug::create([
            'code' => $code,
            'application_id' => $app->id,
            'title' => trim($validated['title']),
            'priority' => $validated['priority'],
            'status' => $validated['status'],
            'deadline' => $validated['deadline'],
            'resolved_at' => $validated['status'] === 'Solved' ? now() : null,
        ]);

        $bug->load('application');

        return response()->json(['data' => $this->format($bug)], 201);
    }

    public function show(string $bug): JsonResponse
    {
        $model = $this->findByCodeOrId($bug);

        return response()->json(['data' => $this->format($model)]);
    }

    public function update(Request $request, string $bug): JsonResponse
    {
        $model = $this->findByCodeOrId($bug);

        $validated = $request->validate([
            'appId' => ['sometimes', 'required', 'string'],
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'priority' => ['sometimes', 'required', 'in:Critical,High,Medium,Low'],
            'status' => ['sometimes', 'required', 'in:Open,In Progress,Solved'],
            'deadline' => ['sometimes', 'required', 'date'],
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
        if (isset($validated['priority'])) {
            $model->priority = $validated['priority'];
        }
        if (isset($validated['deadline'])) {
            $model->deadline = $validated['deadline'];
        }
        if (isset($validated['status'])) {
            $model->status = $validated['status'];
            if ($validated['status'] === 'Solved' && ! $model->resolved_at) {
                $model->resolved_at = now();
            } elseif ($validated['status'] !== 'Solved') {
                $model->resolved_at = null;
            }
        }

        $model->save();
        $model->load('application');

        return response()->json(['data' => $this->format($model)]);
    }

    public function destroy(string $bug): JsonResponse
    {
        $model = $this->findByCodeOrId($bug);
        $model->delete();

        return response()->json(['message' => 'Bug berhasil dihapus.']);
    }

    private function findByCodeOrId(string $identifier): Bug
    {
        return Bug::with('application')
            ->where('code', $identifier)
            ->when(ctype_digit($identifier), fn ($q) => $q->orWhere('id', (int) $identifier))
            ->firstOrFail();
    }

    private function format(Bug $bug): array
    {
        return [
            'id' => $bug->code,
            'dbId' => $bug->id,
            'appId' => $bug->application?->code ?? '',
            'title' => $bug->title,
            'priority' => $bug->priority,
            'status' => $bug->status,
            'deadline' => $bug->deadline?->format('Y-m-d') ?? '',
        ];
    }
}

