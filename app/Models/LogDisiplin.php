<?php

namespace App\Models;

use Database\Factories\LogDisiplinFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'user_id',
    'log_date',
    'nominal_invested',
    'target_asset_class',
    'disciplined_status',
    'emotional_state',
])]
class LogDisiplin extends Model
{
    /** @use HasFactory<LogDisiplinFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'log_date' => 'date',
            'nominal_invested' => 'decimal:2',
            'disciplined_status' => 'boolean',
        ];
    }

    /**
     * Get the user that owns this discipline log.
     *
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
