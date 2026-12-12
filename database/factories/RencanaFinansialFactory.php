<?php

namespace Database\Factories;

use App\Models\RencanaFinansial;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<RencanaFinansial>
 */
class RencanaFinansialFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'profile_age' => fake()->numberBetween(18, 50),
            'burden_category' => fake()->numberBetween(0, 2),
            'monthly_budget' => fake()->randomFloat(2, 100000, 10000000),
            'target_future_value' => fake()->randomFloat(2, 100000000, 5000000000),
            'target_horizon_years' => fake()->numberBetween(5, 35),
            'allocation_cash_pct' => 10.00,
            'allocation_fixed_pct' => 20.00,
            'allocation_equity_pct' => 70.00,
            'behavioral_contract_signed' => fake()->boolean(),
        ];
    }
}
