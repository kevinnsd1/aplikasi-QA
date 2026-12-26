<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('manual_books', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->foreignId('application_id')->constrained('applications')->cascadeOnDelete();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('version', 50);
            $table->date('updated_date');
            $table->string('cover_url')->nullable();
            $table->string('pdf_name');
            $table->string('pdf_url')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('manual_books');
    }
};

