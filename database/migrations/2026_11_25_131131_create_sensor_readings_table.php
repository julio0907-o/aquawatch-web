<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sensor_readings', function (Blueprint $table) {
            $table->id();
            $table->string('sensor_id', 10);
            $table->string('day', 10);
            $table->double('ph');
            $table->double('turbidity');
            $table->double('tds');
            $table->double('do');
            $table->timestamps();

            $table->foreign('sensor_id')
                ->references('id')
                ->on('sensors')
                ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sensor_readings');
    }
};