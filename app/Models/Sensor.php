<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Sensor extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'name',
        'area',
        'x',
        'y',
    ];

    public function series()
    {
        return $this->hasMany(SensorReading::class, 'sensor_id', 'id');
    }
}