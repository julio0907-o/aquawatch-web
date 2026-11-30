<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SensorReading extends Model
{
    protected $fillable = [
        'sensor_id',
        'day',
        'ph',
        'turbidity',
        'tds',
        'do',
    ];

    protected $hidden = [
        'id',
        'sensor_id',
        'created_at',
        'updated_at',
    ];
}