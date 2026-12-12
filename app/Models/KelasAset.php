<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'code',
    'name',
    'historical_return_min',
    'historical_return_max',
    'default_benchmark_cagr',
    'volatility_level',
    'description',
])]
class KelasAset extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'historical_return_min' => 'decimal:2',
            'historical_return_max' => 'decimal:2',
            'default_benchmark_cagr' => 'decimal:2',
        ];
    }
}
