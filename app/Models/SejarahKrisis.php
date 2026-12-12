<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'crisis_name',
    'period_year',
    'ihsg_max_drawdown_pct',
    'recovery_duration_months',
    'lesson_learned',
    'context_data',
])]
class SejarahKrisis extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'ihsg_max_drawdown_pct' => 'decimal:2',
            'recovery_duration_months' => 'integer',
            'context_data' => 'array',
        ];
    }
}
