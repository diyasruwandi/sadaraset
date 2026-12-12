<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'emiten_symbol',
    'case_type',
    'title',
    'description',
    'fair_value_estimate',
    'market_price_peak',
    'financial_outcome_metrics',
])]
class KasusValuasi extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'fair_value_estimate' => 'decimal:2',
            'market_price_peak' => 'decimal:2',
            'financial_outcome_metrics' => 'array',
        ];
    }
}
