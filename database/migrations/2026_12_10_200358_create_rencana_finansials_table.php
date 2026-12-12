<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rencana_finansials', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->unsignedTinyInteger('profile_age');
            $table->unsignedTinyInteger('burden_category')->comment('0: Lajang, 1: Berkeluarga, 2: Sandwich');
            $table->decimal('monthly_budget', 14, 2);
            $table->decimal('target_future_value', 16, 2);
            $table->unsignedTinyInteger('target_horizon_years');
            $table->decimal('allocation_cash_pct', 5, 2);
            $table->decimal('allocation_fixed_pct', 5, 2);
            $table->decimal('allocation_equity_pct', 5, 2);
            $table->boolean('behavioral_contract_signed')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rencana_finansials');
    }
};
