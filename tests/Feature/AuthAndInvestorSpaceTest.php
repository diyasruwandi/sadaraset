<?php

namespace Tests\Feature;

use App\Models\LogDisiplin;
use App\Models\RencanaFinansial;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AuthAndInvestorSpaceTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_is_redirected_to_login_from_protected_routes(): void
    {
        $owner = User::factory()->create();
        $blueprint = RencanaFinansial::create([
            'user_id' => $owner->id,
            'profile_age' => 27,
            'burden_category' => 1,
            'monthly_budget' => 1500000,
            'target_future_value' => 300000000,
            'target_horizon_years' => 15,
            'allocation_cash_pct' => 20,
            'allocation_fixed_pct' => 30,
            'allocation_equity_pct' => 50,
            'behavioral_contract_signed' => false,
        ]);

        $this->get(route('investor.space'))->assertRedirect(route('login'));
        $this->get(route('blueprints.print', $blueprint))->assertRedirect(route('login'));
        $this->post(route('blueprints.store'), [])->assertRedirect(route('login'));
        $this->post(route('discipline-logs.store'), [])->assertRedirect(route('login'));
    }

    public function test_user_can_register_and_is_redirected_to_investor_space(): void
    {
        $response = $this->post(route('register.store'), [
            'name' => '  Budi Investor  ',
            'email' => 'BUDI@EXAMPLE.COM',
            'password' => 'RahasiaAman123!',
            'password_confirmation' => 'RahasiaAman123!',
        ]);

        $response->assertRedirect(route('investor.space'));
        $this->assertAuthenticated();

        $user = User::where('email', 'budi@example.com')->first();
        $this->assertNotNull($user);
        $this->assertSame('Budi Investor', $user->name);
        $this->assertTrue(Hash::check('RahasiaAman123!', $user->password));
    }

    public function test_registration_validates_duplicate_email_and_password_confirmation(): void
    {
        User::factory()->create(['email' => 'terdaftar@example.com']);

        $response = $this->from(route('register'))->post(route('register.store'), [
            'name' => 'Duplikat',
            'email' => 'TERDAFTAR@EXAMPLE.COM',
            'password' => 'abc',
            'password_confirmation' => 'beda',
        ]);

        $response->assertRedirect(route('register'));
        $response->assertSessionHasErrors(['email', 'password']);
        $this->assertGuest();
    }

    public function test_user_can_login_logout_and_is_rate_limited_after_five_failures(): void
    {
        $user = User::factory()->create([
            'email' => 'investor@example.com',
            'password' => 'PasswordKuat123!',
        ]);

        for ($attempt = 0; $attempt < 5; $attempt++) {
            $failed = $this->from(route('login'))->post(route('login.attempt'), [
                'email' => 'investor@example.com',
                'password' => 'PasswordSalah',
            ]);
            $failed->assertSessionHasErrors('email');
        }

        $throttled = $this->from(route('login'))->post(route('login.attempt'), [
            'email' => 'investor@example.com',
            'password' => 'PasswordKuat123!',
        ]);
        $throttled->assertSessionHasErrors('email');
        $this->assertGuest();

        $otherUser = User::factory()->create([
            'email' => 'sukses@example.com',
            'password' => 'PasswordKuat123!',
        ]);

        $loginResponse = $this->post(route('login.attempt'), [
            'email' => 'SUKSES@EXAMPLE.COM',
            'password' => 'PasswordKuat123!',
            'remember' => true,
        ]);

        $loginResponse->assertRedirect(route('investor.space'));
        $this->assertAuthenticatedAs($otherUser);

        $logoutResponse = $this->post(route('logout'));
        $logoutResponse->assertRedirect(route('home'));
        $this->assertGuest();
        $this->assertNotNull($user->id);
    }

    public function test_authenticated_user_can_view_investor_space_and_manage_blueprint(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('investor.space'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('InvestorSpace')
                ->has('blueprints', 0)
                ->has('disciplineLogs', 0)
                ->has('assetClasses')
            );

        $storeResponse = $this->actingAs($user)->post(route('blueprints.store'), [
            'profile_age' => 26,
            'burden_category' => 0,
            'monthly_budget' => 2500000,
            'target_future_value' => 500000000,
            'target_horizon_years' => 15,
            'allocation_cash_pct' => 20,
            'allocation_fixed_pct' => 30,
            'allocation_equity_pct' => 50,
            'behavioral_contract_signed' => false,
        ]);

        $storeResponse->assertRedirect(route('investor.space'));

        $blueprint = RencanaFinansial::where('user_id', $user->id)->first();
        $this->assertNotNull($blueprint);
        $this->assertFalse($blueprint->behavioral_contract_signed);

        $this->actingAs($user)
            ->post(route('blueprints.sign', $blueprint))
            ->assertRedirect(route('investor.space'));

        $blueprint->refresh();
        $this->assertTrue($blueprint->behavioral_contract_signed);

        $this->actingAs($user)
            ->get(route('blueprints.print', $blueprint))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('BlueprintPrint')
                ->where('blueprint.id', $blueprint->id)
                ->has('recentLogs')
            );

        $this->actingAs($user)
            ->delete(route('blueprints.destroy', $blueprint))
            ->assertRedirect(route('investor.space'));

        $this->assertDatabaseMissing('rencana_finansials', ['id' => $blueprint->id]);
    }

    public function test_blueprint_requires_allocation_sum_to_equal_hundred_percent(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->from(route('investor.space'))
            ->post(route('blueprints.store'), [
                'profile_age' => 26,
                'burden_category' => 0,
                'monthly_budget' => 1000000,
                'target_future_value' => 200000000,
                'target_horizon_years' => 10,
                'allocation_cash_pct' => 10,
                'allocation_fixed_pct' => 20,
                'allocation_equity_pct' => 30,
            ]);

        $response->assertRedirect(route('investor.space'));
        $response->assertSessionHasErrors('allocation_equity_pct');
        $this->assertDatabaseCount('rencana_finansials', 0);
    }

    public function test_authenticated_user_can_create_and_delete_discipline_logs_with_validation(): void
    {
        $user = User::factory()->create();

        $invalid = $this->actingAs($user)
            ->from(route('investor.space'))
            ->post(route('discipline-logs.store'), [
                'log_date' => now()->addDays(2)->toDateString(),
                'nominal_invested' => 5000,
                'target_asset_class' => 'CRYPTO',
                'disciplined_status' => true,
                'emotional_state' => 'Panik',
            ]);

        $invalid->assertRedirect(route('investor.space'));
        $invalid->assertSessionHasErrors(['log_date', 'nominal_invested', 'target_asset_class', 'emotional_state']);

        $valid = $this->actingAs($user)->post(route('discipline-logs.store'), [
            'log_date' => now()->toDateString(),
            'nominal_invested' => 1000000,
            'target_asset_class' => 'INDEX_STOCK',
            'disciplined_status' => true,
            'emotional_state' => 'Tenang',
        ]);

        $valid->assertRedirect(route('investor.space'));

        $log = LogDisiplin::where('user_id', $user->id)->first();
        $this->assertNotNull($log);
        $this->assertSame('INDEX_STOCK', $log->target_asset_class);
        $this->assertSame('Tenang', $log->emotional_state);

        $this->actingAs($user)
            ->delete(route('discipline-logs.destroy', $log))
            ->assertRedirect(route('investor.space'));

        $this->assertDatabaseMissing('log_disiplins', ['id' => $log->id]);
    }

    public function test_user_cannot_access_or_modify_another_users_blueprint_or_discipline_log(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();

        $blueprint = RencanaFinansial::create([
            'user_id' => $owner->id,
            'profile_age' => 30,
            'burden_category' => 1,
            'monthly_budget' => 3000000,
            'target_future_value' => 600000000,
            'target_horizon_years' => 12,
            'allocation_cash_pct' => 15,
            'allocation_fixed_pct' => 35,
            'allocation_equity_pct' => 50,
            'behavioral_contract_signed' => false,
        ]);

        $log = LogDisiplin::create([
            'user_id' => $owner->id,
            'log_date' => now()->toDateString(),
            'nominal_invested' => 1500000,
            'target_asset_class' => 'SBN',
            'disciplined_status' => true,
            'emotional_state' => 'Tenang',
        ]);

        $this->actingAs($intruder)->get(route('blueprints.print', $blueprint))->assertForbidden();
        $this->actingAs($intruder)->post(route('blueprints.sign', $blueprint))->assertForbidden();
        $this->actingAs($intruder)->delete(route('blueprints.destroy', $blueprint))->assertForbidden();
        $this->actingAs($intruder)->delete(route('discipline-logs.destroy', $log))->assertForbidden();

        $this->assertDatabaseHas('rencana_finansials', ['id' => $blueprint->id]);
        $this->assertDatabaseHas('log_disiplins', ['id' => $log->id]);
    }
}
