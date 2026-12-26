<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('test_docs', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->foreignId('application_id')->constrained('applications')->cascadeOnDelete();
            $table->string('feature');
            $table->text('steps');
            $table->text('expected_result');
            $table->text('actual_result');
            $table->enum('status', ['Pass', 'Fail'])->default('Pass');
            $table->date('tested_at');
            $table->string('screenshot_url')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('test_docs');
    }
};

