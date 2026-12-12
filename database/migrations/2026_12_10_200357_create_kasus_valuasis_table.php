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
        Schema::create('kasus_valuasis', function (Blueprint $table) {
            $table->id();
            $table->string('emiten_symbol', 10)->unique();
            $table->enum('case_type', ['FCA_TRAP', 'VALUE_COMPOUNDER']);
            $table->string('title', 150);
            $table->text('description');
            $table->decimal('fair_value_estimate', 12, 2);
            $table->decimal('market_price_peak', 12, 2);
            $table->json('financial_outcome_metrics');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('kasus_valuasis');
    }
};
