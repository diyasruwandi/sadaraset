<?php

namespace App\Http\Controllers;

use App\Models\KasusValuasi;
use App\Models\KelasAset;
use App\Models\SejarahKrisis;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the SadarAset workspace via Inertia + React.
     */
    public function __invoke(Request $request): Response
    {
        $assetClasses = KelasAset::query()
            ->orderBy('default_benchmark_cagr')
            ->get();

        $benchmarksByCode = $assetClasses->keyBy('code');

        $assetBenchmarks = [
            'cash' => (float) ($benchmarksByCode->get('RDPU')?->default_benchmark_cagr ?? 5.15),
            'fixed' => (float) ($benchmarksByCode->get('SBN')?->default_benchmark_cagr ?? 6.40),
            'equity' => (float) ($benchmarksByCode->get('INDEX_STOCK')?->default_benchmark_cagr ?? 11.50),
        ];

        $valuationCases = KasusValuasi::query()
            ->orderBy('case_type')
            ->get();

        $crises = SejarahKrisis::query()
            ->orderBy('period_year')
            ->get();

        return Inertia::render('Home', [
            'assetClasses' => $assetClasses,
            'assetBenchmarks' => $assetBenchmarks,
            'valuationCases' => $valuationCases,
            'crises' => $crises,
        ]);
    }
}
