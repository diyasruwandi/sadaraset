<?php

namespace App\Models;

use Database\Factories\RencanaFinansialFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'user_id',
    'profile_age',
    'burden_category',
    'monthly_budget',
    'target_future_value',
    'target_horizon_years',
    'allocation_cash_pct',
    'allocation_fixed_pct',
    'allocation_equity_pct',
    'behavioral_contract_signed',
])]
class RencanaFinansial extends Model
{
    /** @use HasFactory<RencanaFinansialFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'profile_age' => 'integer',
            'burden_category' => 'integer',
            'monthly_budget' => 'decimal:2',
            'target_future_value' => 'decimal:2',
            'target_horizon_years' => 'integer',
            'allocation_cash_pct' => 'decimal:2',
            'allocation_fixed_pct' => 'decimal:2',
            'allocation_equity_pct' => 'decimal:2',
            'behavioral_contract_signed' => 'boolean',
        ];
    }

    /**
     * Get the user that owns this financial blueprint.
     *
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
