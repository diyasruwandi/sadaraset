<?php

namespace Database\Factories;

use App\Models\LogDisiplin;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<LogDisiplin>
 */
class LogDisiplinFactory extends Factory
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
            'log_date' => fake()->date(),
            'nominal_invested' => fake()->randomFloat(2, 100000, 5000000),
            'target_asset_class' => fake()->randomElement(['RDPU', 'SBN', 'GOLD', 'INDEX_STOCK']),
            'disciplined_status' => fake()->boolean(80),
            'emotional_state' => fake()->randomElement(['Tenang', 'Cemas', 'Serakah', 'FOMO']),
        ];
    }
}
