<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reports', function (Blueprint $table) {
            $table->id();
            $table->string('code', 20)->unique();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('sensor_id', 10);
            $table->string('kind', 100);
            $table->text('text');
            $table->string('status', 30)->default('Diterima');
            $table->string('reporter_name', 100);
            $table->string('contact', 100);
            $table->timestamps();

            $table->foreign('sensor_id')
                ->references('id')
                ->on('sensors')
                ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};