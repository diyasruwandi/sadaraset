<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Fillable(['name', 'email', 'password'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Get the saved financial blueprints for this user.
     *
     * @return HasMany<RencanaFinansial, $this>
     */
    public function rencanaFinansials(): HasMany
    {
        return $this->hasMany(RencanaFinansial::class);
    }

    /**
     * Get the discipline habit logs for this user.
     *
     * @return HasMany<LogDisiplin, $this>
     */
    public function logDisiplins(): HasMany
    {
        return $this->hasMany(LogDisiplin::class);
    }
}
