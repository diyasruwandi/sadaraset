import { useMemo, useState } from 'react';
import { calculateAssetAllocation, formatIDR } from '../financial-engine';
import type { BurdenCategory } from '../financial-engine';
import type { AssetBenchmarks, ProfileSyncPayload } from '../types';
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
    assetBenchmarks: AssetBenchmarks;
    onApplyProfile: (profile: ProfileSyncPayload) => void;
}

export default function ProfilerModule({ assetBenchmarks, onApplyProfile }: ProfilerModuleProps) {
    const [age, setAge] = useState<number>(26);
    const [monthlyBudget, setMonthlyBudget] = useState<number>(1500000);
    const [burdenCategory, setBurdenCategory] = useState<BurdenCategory>(0);

    const result = useMemo(
        () =>
            calculateAssetAllocation({
                age,
                monthlyBudget,
                burdenCategory,
                assetBenchmarks,
            }),
        [age, monthlyBudget, burdenCategory, assetBenchmarks],
    );

    return (
        <section id="modul-profiler" className="scroll-mt-10">
            <div className="mb-5 max-w-2xl space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    Langkah 1 &bull; Bagi Pos Uang Sesuai Kondisi Hidup
                </p>
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    Seberapa Besar Pos Aman vs Pos Pertumbuhan untuk Anda?
                </h2>
                <p className="text-sm text-gray-600">
                    Geser usia, masukkan uang yang bisa disisihkan tiap bulan, dan pilih tanggungan keluarga Anda. Pembagian langsung berubah otomatis.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-5">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="profiler-age" className="text-sm font-medium text-gray-700">
                                Usia Anda Saat Ini
                            </label>
                            <span className="text-sm font-bold text-gray-900 tabular-nums">{age} tahun</span>
                        </div>
                        <input
                            id="profiler-age"
                            type="range"
                            min={17}
                            max={65}
                            step={1}
                            value={age}
                            onChange={(e) => setAge(Number(e.target.value))}
                            className="w-full accent-emerald-600"
                        />
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>17 th</span>
                            <span>40+ th (Kejar Pensiun)</span>
                            <span>65 th</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="profiler-budget" className="block text-sm font-medium text-gray-700">
                            Uang yang Bisa Disisihkan Tiap Bulan (Rp)
                        </label>
                        <input
                            id="profiler-budget"
                            type="number"
                            min={10000}
                            step={50000}
                            value={monthlyBudget}
                            onChange={(e) => setMonthlyBudget(Math.max(0, Number(e.target.value) || 0))}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 tabular-nums focus:border-emerald-600 focus:outline-none"
                        />
                        <div className="flex flex-wrap gap-2 pt-1">
                            {QUICK_BUDGETS.map((preset) => (
                                <button
                                    key={preset.value}
                                    type="button"
                                    onClick={() => setMonthlyBudget(preset.value)}
                                    className="rounded border border-gray-300 bg-gray-50 px-2.5 py-1 text-xs text-gray-700 hover:bg-gray-100"
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <span className="block text-sm font-medium text-gray-700">Tanggungan Keluarga Saat Ini</span>
                        <div className="grid gap-2">
                            {BURDEN_OPTIONS.map((opt) => {
                                const isActive = burdenCategory === opt.value;

                                return (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => setBurdenCategory(opt.value)}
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
                                <p className="text-xs text-gray-500">Saran Strategi untuk Kondisi Anda</p>
                                <h3 className="text-lg font-bold text-gray-900">{result.strategyLabel}</h3>
                            </div>
                            <div className="flex items-center gap-2">
                                {result.catchUpMode && (
                                    <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                                        Mode Kejar Pensiun Aktif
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
                                    Perkiraan tumbuh rata-rata: {result.weightedExpectedReturnPct}% per tahun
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
                            <strong>{formatIDR(monthlyBudget)}</strong> per bulan, amankan dulu{' '}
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
                                onClick={() =>
                                    onApplyProfile({
                                        age: result.age,
                                        monthlyBudget,
                                        expectedReturnPct: result.weightedExpectedReturnPct,
                                        years: Math.max(5, result.yearsToRetirement || 15),
                                    })
                                }
                                className="rounded-md bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-700"
                            >
                                Hitung Hasil Tabungan dari Profil Ini &rarr;
                            </button>
                        </div>

                        <PojkDisclaimer compact />
                    </div>
                </div>
            </div>
        </section>
    );
}
