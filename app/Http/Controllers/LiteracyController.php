<?php

namespace App\Http\Controllers;

use App\Models\BukuKlasik;
use App\Models\KuisLiterasi;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LiteracyController extends Controller
{
    /**
     * Display the curated classic wisdom library and Pre-Test/Post-Test literacy evaluation (FR-E1, FR-E2).
     */
    public function __invoke(Request $request): Response
    {
        $classicBooks = BukuKlasik::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get([
                'title',
                'author',
                'core_concept',
                'idx_application',
                'quote',
            ]);

        $quizQuestions = KuisLiterasi::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (KuisLiterasi $question): array => [
                'id' => $question->slug,
                'prompt' => $question->prompt,
                'options' => $question->options,
                'correct_index' => $question->correct_index,
                'explanation' => $question->explanation,
            ])
            ->values();

        return Inertia::render('Literacy', [
            'classicBooks' => $classicBooks,
            'quizQuestions' => $quizQuestions,
        ]);
    }
}
