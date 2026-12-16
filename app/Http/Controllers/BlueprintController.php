<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBlueprintRequest;
use App\Models\KelasAset;
use App\Models\RencanaFinansial;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class BlueprintController extends Controller
{
    /**
     * Display the authenticated investor's workspace (Blueprints & Habit Tracker).
     */
    public function index(Request $request): Response
    {
        $user = $request->user();

        $blueprints = $user->rencanaFinansials()
            ->latest()
            ->get();

        $disciplineLogs = $user->logDisiplins()
            ->latest('log_date')
            ->latest('id')
            ->get();

        $assetClasses = KelasAset::query()
            ->orderBy('default_benchmark_cagr')
            ->get();

        return Inertia::render('InvestorSpace', [
            'blueprints' => $blueprints,
            'disciplineLogs' => $disciplineLogs,
            'assetClasses' => $assetClasses,
        ]);
    }

    /**
     * Persist a new financial blueprint for the authenticated user.
     */
    public function store(StoreBlueprintRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $request->user()->rencanaFinansials()->create([
            'profile_age' => $validated['profile_age'],
            'burden_category' => $validated['burden_category'],
            'monthly_budget' => $validated['monthly_budget'],
            'target_future_value' => $validated['target_future_value'],
            'target_horizon_years' => $validated['target_horizon_years'],
            'allocation_cash_pct' => $validated['allocation_cash_pct'],
            'allocation_fixed_pct' => $validated['allocation_fixed_pct'],
            'allocation_equity_pct' => $validated['allocation_equity_pct'],
            'behavioral_contract_signed' => (bool) ($validated['behavioral_contract_signed'] ?? false),
        ]);

        return redirect()
            ->route('investor.space')
            ->with('success', 'Blueprint Peta Finansial berhasil disimpan ke akun Anda.');
    }

    /**
     * Digitally sign the behavioral self-contract for an owned blueprint.
     */
    public function signContract(Request $request, RencanaFinansial $rencanaFinansial): RedirectResponse
    {
        Gate::authorize('update', $rencanaFinansial);

        $rencanaFinansial->update([
            'behavioral_contract_signed' => true,
        ]);

        return redirect()
            ->route('investor.space')
            ->with('success', 'Komitmen Behavioral Self-Contract berhasil ditandatangani.');
    }

    /**
     * Delete an owned financial blueprint.
     */
    public function destroy(Request $request, RencanaFinansial $rencanaFinansial): RedirectResponse
    {
        Gate::authorize('delete', $rencanaFinansial);

        $rencanaFinansial->delete();

        return redirect()
            ->route('investor.space')
            ->with('success', 'Blueprint berhasil dihapus.');
    }

    /**
     * Render the 1-page A4 print-ready blueprint view for the owner.
     */
    public function print(Request $request, RencanaFinansial $rencanaFinansial): Response
    {
        Gate::authorize('view', $rencanaFinansial);

        $recentLogs = $request->user()
            ->logDisiplins()
            ->latest('log_date')
            ->latest('id')
            ->limit(5)
            ->get();

        return Inertia::render('BlueprintPrint', [
            'blueprint' => $rencanaFinansial,
            'recentLogs' => $recentLogs,
        ]);
    }
}
