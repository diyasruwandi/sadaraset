<?php

namespace Tests\Feature;

use App\Models\KasusValuasi;
use App\Models\KelasAset;
use App\Models\LogDisiplin;
use App\Models\RencanaFinansial;
use App\Models\SejarahKrisis;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DatabaseSchemaAndSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_database_seeder_populates_reference_tables_idempotently(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('kelas_asets', 4);
        $this->assertDatabaseCount('sejarah_krises', 3);
        $this->assertDatabaseCount('kasus_valuasis', 2);

        $indexStock = KelasAset::where('code', 'INDEX_STOCK')->first();
        $this->assertNotNull($indexStock);
        $this->assertSame('11.50', $indexStock->default_benchmark_cagr);

        $krisis2020 = SejarahKrisis::where('period_year', '2020')->first();
        $this->assertNotNull($krisis2020);
        $this->assertIsArray($krisis2020->context_data);
        $this->assertArrayHasKey('labels', $krisis2020->context_data);
        $this->assertArrayHasKey('index_points', $krisis2020->context_data);

        $fcaTrap = KasusValuasi::where('emiten_symbol', 'EMITEN-A')->first();
        $this->assertNotNull($fcaTrap);
        $this->assertSame('FCA_TRAP', $fcaTrap->case_type);
        $this->assertIsArray($fcaTrap->financial_outcome_metrics);
        $this->assertArrayHasKey('status', $fcaTrap->financial_outcome_metrics);
    }

    public function test_user_owns_rencana_finansials_and_log_disiplins_with_cascade_delete(): void
    {
        $user = User::factory()->create();

        $blueprint = RencanaFinansial::factory()->for($user)->create([
            'burden_category' => 2,
            'behavioral_contract_signed' => true,
        ]);

        $log = LogDisiplin::factory()->for($user)->create([
            'target_asset_class' => 'INDEX_STOCK',
            'emotional_state' => 'Tenang',
        ]);

        $this->assertCount(1, $user->rencanaFinansials);
        $this->assertCount(1, $user->logDisiplins);
        $this->assertTrue($blueprint->user->is($user));
        $this->assertTrue($log->user->is($user));
        $this->assertTrue($blueprint->behavioral_contract_signed);

        $user->delete();

        $this->assertDatabaseMissing('rencana_finansials', ['id' => $blueprint->id]);
        $this->assertDatabaseMissing('log_disiplins', ['id' => $log->id]);
    }
}
