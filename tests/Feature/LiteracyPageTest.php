<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LiteracyPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_literacy_page_renders_books_and_five_quiz_questions(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->get(route('literasi'));

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Literacy')
            ->has('classicBooks', 3)
            ->has('quizQuestions', 5)
            ->where('classicBooks.0.author', 'Benjamin Graham')
            ->where('quizQuestions.0.id', 'q1_fca_fomo')
        );
    }
}
