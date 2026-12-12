import { useMemo } from 'react';
import { calculateAssetAllocation, formatIDR } from '../financial-engine';
import type { BurdenCategory } from '../financial-engine';
import type { AssetBenchmarks, ProfilerState } from '../types';
import CurrencyInput from './CurrencyInput';
import PojkDisclaimer from './PojkDisclaimer';

const BURDEN_OPTIONS: ReadonlyArray<{ value: BurdenCategory; title: string; desc: string }> = [
    { value: 0, title: 'Lajang / Belum Ada Tanggungan', desc: 'Hanya menanggung kebutuhan pribadi' },
    { value: 1, title: 'Menikah & Punya Anak', desc: 'Menanggung biaya keluarga dan anak' },
    { value: 2, title: 'Generasi Sandwich', desc: 'Menanggung anak sekaligus membantu orang tua/mertua' },
];

const QUICK_BUDGETS: ReadonlyArray<{ label: string; value: number }> = [
    { label: 'Rp500 rb', value: 500000 },
    { label: 'Rp1,5 jt', value: 1500000 },
    { label: 'Rp3,5 jt', value: 3500000 },
    { label: 'Rp7,5 jt', value: 7500000 },
];

interface ProfilerModuleProps {
    profiler: ProfilerState;
    assetBenchmarks: AssetBenchmarks;
    onChange: (next: ProfilerState) => void;
    onGoToCompounding: () => void;
}

export default function ProfilerModule({
    profiler,
    assetBenchmarks,
    onChange,
    onGoToCompounding,
}: ProfilerModuleProps) {
    const result = useMemo(
        () =>
            calculateAssetAllocation({
                age: profiler.age,
                monthlyBudget: profiler.monthlyBudget,
                burdenCategory: profiler.burdenCategory,
                assetBenchmarks,
            }),
        [profiler.age, profiler.monthlyBudget, profiler.burdenCategory, assetBenchmarks],
    );

    return (
        <section id="modul-profiler" className="space-y-4">
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-5">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="profiler-age" className="text-xs font-medium text-gray-700">
                                Usia Anda Saat Ini
                            </label>
                            <span className="text-sm font-bold text-gray-900 tabular-nums">{profiler.age} tahun</span>
                        </div>
                        <input
                            id="profiler-age"
                            type="range"
                            min={17}
                            max={65}
                            step={1}
                            value={profiler.age}
                            onChange={(e) => onChange({ ...profiler, age: Number(e.target.value) })}
                            className="w-full accent-emerald-600"
                        />
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>17 th</span>
                            <span>40+ th (Mode Jaga Modal)</span>
                            <span>65 th</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <CurrencyInput
                            id="profiler-budget"
                            label="Dana yang Bisa Disisihkan Tiap Bulan"
                            value={profiler.monthlyBudget}
                            min={10000}
                            step={50000}
                            onChange={(monthlyBudget) => onChange({ ...profiler, monthlyBudget })}
                        />
                        <div className="flex flex-wrap gap-2">
                            {QUICK_BUDGETS.map((preset) => (
                                <button
                                    key={preset.value}
                                    type="button"
                                    onClick={() => onChange({ ...profiler, monthlyBudget: preset.value })}
                                    className={`rounded border px-2.5 py-1 text-xs transition ${
                                        profiler.monthlyBudget === preset.value
                                            ? 'border-emerald-600 bg-emerald-50 font-medium text-emerald-800'
                                            : 'border-gray-300 bg-gray-50 text-gray-700 hover:bg-gray-100'
                                    }`}
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <span className="block text-xs font-medium text-gray-700">Tanggungan Keluarga Saat Ini</span>
                        <div className="grid gap-2">
                            {BURDEN_OPTIONS.map((opt) => {
                                const isActive = profiler.burdenCategory === opt.value;

                                return (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => onChange({ ...profiler, burdenCategory: opt.value })}
                                        className={`flex flex-col rounded-md border px-3.5 py-2.5 text-left transition ${
                                            isActive
                                                ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                                                : 'border-gray-200 bg-white text-gray-800 hover:bg-gray-50'
                                        }`}
                                    >
                                        <span className="text-xs font-semibold">{opt.title}</span>
                                        <span className="text-xs text-gray-500">{opt.desc}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-between space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-7">
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                            <div>
                                <p className="text-xs text-gray-500">Rekomendasi Strategi</p>
                                <h2 className="text-lg font-bold text-gray-900">{result.strategyLabel}</h2>
                            </div>
                            <div className="flex items-center gap-2">
                                {result.catchUpMode && (
                                    <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                                        Mode Kejar Pensiun
                                    </span>
                                )}
                                <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                                    {result.liquidityFlexibilityLabel}
                                </span>
                            </div>
                        </div>

                        <p className="text-sm leading-relaxed text-gray-600">{result.rationale}</p>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs font-medium text-gray-600">
                                <span>Pembagian 3 Pos Uang</span>
                                <span className="tabular-nums">
                                    Perkiraan tumbuh rata-rata: {result.weightedExpectedReturnPct}% / thn
                                </span>
                            </div>
                            <div className="flex h-3 w-full overflow-hidden rounded-full bg-gray-100">
                                <div
                                    className="bg-sky-500 transition-all duration-300"
                                    style={{ width: `${result.allocation.cashPct}%` }}
                                    title="Dana Darurat / Pasar Uang"
                                />
                                <div
                                    className="bg-amber-500 transition-all duration-300"
                                    style={{ width: `${result.allocation.fixedPct}%` }}
                                    title="SBN Ritel"
                                />
                                <div
                                    className="bg-emerald-600 transition-all duration-300"
                                    style={{ width: `${result.allocation.equityPct}%` }}
                                    title="Saham / Reksa Dana Indeks"
                                />
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3">
                            <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                                    <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
                                    Dana Mudah Dicairkan
                                </div>
                                <p className="mt-1 text-lg font-bold text-gray-900 tabular-nums">
                                    {result.allocation.cashPct}%
                                </p>
                                <p className="text-xs font-semibold text-gray-800 tabular-nums">
                                    {formatIDR(result.monthlyAmounts.cash)}/bln
                                </p>
                                <p className="mt-1 text-xs text-gray-500">Reksa Dana Pasar Uang (RDPU)</p>
                            </div>
                            <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                                    Simpanan Dijamin Negara
                                </div>
                                <p className="mt-1 text-lg font-bold text-gray-900 tabular-nums">
                                    {result.allocation.fixedPct}%
                                </p>
                                <p className="text-xs font-semibold text-gray-800 tabular-nums">
                                    {formatIDR(result.monthlyAmounts.fixed)}/bln
                                </p>
                                <p className="mt-1 text-xs text-gray-500">Surat Berharga Negara (SBN)</p>
                            </div>
                            <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                                    Pertumbuhan Jangka Panjang
                                </div>
                                <p className="mt-1 text-lg font-bold text-gray-900 tabular-nums">
                                    {result.allocation.equityPct}%
                                </p>
                                <p className="text-xs font-semibold text-gray-800 tabular-nums">
                                    {formatIDR(result.monthlyAmounts.equity)}/bln
                                </p>
                                <p className="mt-1 text-xs text-gray-500">Reksa Dana Indeks / Blue Chip</p>
                            </div>
                        </div>

                        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-relaxed text-emerald-950">
                            <span className="font-semibold">Intinya untuk Anda:</span> Dari{' '}
                            <strong>{formatIDR(profiler.monthlyBudget)}</strong> per bulan, amankan dulu{' '}
                            <strong>{formatIDR(result.monthlyAmounts.cash + result.monthlyAmounts.fixed)}</strong> ke pos
                            aman (dana darurat &amp; SBN), lalu sisanya{' '}
                            <strong>{formatIDR(result.monthlyAmounts.equity)}</strong> baru diinvestasikan untuk
                            pertumbuhan jangka panjang.
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs text-gray-500 tabular-nums">
                                Waktu tersisa menuju usia pensiun (56 thn): {result.yearsToRetirement} tahun
                            </span>
                            <button
                                type="button"
                                onClick={onGoToCompounding}
                                className="rounded-md bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-700"
                            >
                                Lihat Proyeksi Hasil Tabungan &rarr;
                            </button>
                        </div>

                        <PojkDisclaimer compact />
                    </div>
                </div>
            </div>
        </section>
    );
}
