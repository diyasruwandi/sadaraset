<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreDisciplineLogRequest;
use App\Models\LogDisiplin;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class DisciplineLogController extends Controller
{
    /**
     * Store a monthly discipline & emotional state log entry for the authenticated investor.
     */
    public function store(StoreDisciplineLogRequest $request): RedirectResponse
    {
        $request->user()->logDisiplins()->create($request->validated());

        return redirect()
            ->route('investor.space')
            ->with('success', 'Catatan kebiasaan menabung berhasil disimpan.');
    }

    /**
     * Delete an owned discipline log entry.
     */
    public function destroy(Request $request, LogDisiplin $logDisiplin): RedirectResponse
    {
        Gate::authorize('delete', $logDisiplin);

        $logDisiplin->delete();

        return redirect()
            ->route('investor.space')
            ->with('success', 'Catatan kebiasaan berhasil dihapus.');
    }
}
