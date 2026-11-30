<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    protected $fillable = [
        'code',
        'user_id',
        'sensor_id',
        'kind',
        'text',
        'status',
        'reporter_name',
        'contact',
    ];
}