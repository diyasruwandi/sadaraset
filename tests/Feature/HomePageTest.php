<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Vite;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class HomePageTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_renders_inertia_home_component_with_asset_classes(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->get(route('home'));

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->has('assetClasses', 4)
            ->has('valuationCases', 2)
            ->has('crises', 3)
            ->where('assetBenchmarks.cash', 5.15)
            ->where('assetBenchmarks.fixed', 6.4)
            ->where('assetBenchmarks.equity', 11.5)
        );
    }

    public function test_home_page_uses_https_asset_urls_behind_ngrok_proxy(): void
    {
        $this->seed(DatabaseSeeder::class);
        Vite::useHotFile(storage_path('framework/testing-no-hot'));

        $response = $this->withHeaders([
            'X-Forwarded-Proto' => 'https',
            'X-Forwarded-Host' => 'demo-sadaraset.ngrok-free.app',
        ])->get('/');

        $response->assertStatus(200);
        $response->assertSee('https://demo-sadaraset.ngrok-free.app/build/assets/', false);
    }
}
