import type { FormEvent } from 'react';
import { useMemo, useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { calculateAssetAllocation, ENGINE_CONSTANTS, formatIDR } from '../financial-engine';
import AppLayout from '../Layouts/AppLayout';
import CurrencyInput from '../Components/CurrencyInput';
import PojkDisclaimer from '../Components/PojkDisclaimer';
import type {
    AssetClass,
    CompoundingState,
    DisciplineLog,
    EmotionalState,
    FinancialBlueprint,
    ProfilerState,
    TargetAssetCode,
} from '../types';

const STORAGE_KEY = 'sadaraset_modul_ab_v1';
const EMOTIONAL_STATES: EmotionalState[] = ['Tenang', 'Cemas', 'Serakah', 'FOMO'];
const ASSET_CODES: ReadonlyArray<{ code: TargetAssetCode; label: string }> = [
    { code: 'RDPU', label: 'Pasar Uang (RDPU)' },
    { code: 'SBN', label: 'SBN Ritel' },
    { code: 'GOLD', label: 'Emas Batangan' },
    { code: 'INDEX_STOCK', label: 'Saham Indeks / Blue Chip' },
];

interface InvestorSpaceProps {
    blueprints: FinancialBlueprint[];
    disciplineLogs: DisciplineLog[];
    assetClasses: AssetClass[];
}

function readLatestSimulation(): {
    age: number;
    burdenCategory: 0 | 1 | 2;
    monthlyBudget: number;
    targetAmount: number;
    years: number;
    cashPct: number;
    fixedPct: number;
    equityPct: number;
} {
    const fallbackProfiler: ProfilerState = { age: 26, monthlyBudget: 1500000, burdenCategory: 0 };
    let profiler = fallbackProfiler;
    let compounding: Partial<CompoundingState> = {};

    if (typeof window !== 'undefined' && window.localStorage) {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw) as {
                    profiler?: ProfilerState;
                    compounding?: Partial<CompoundingState>;
                };
                if (parsed.profiler) {
                    profiler = parsed.profiler;
                }
                if (parsed.compounding) {
                    compounding = parsed.compounding;
                }
            }
        } catch {
            // Ignore malformed storage
        }
    }

    const allocation = calculateAssetAllocation({
        age: profiler.age,
        monthlyBudget: profiler.monthlyBudget,
        burdenCategory: profiler.burdenCategory,
    });

    return {
        age: allocation.age,
        burdenCategory: allocation.burdenCategory,
        monthlyBudget: compounding.monthlyContribution ?? profiler.monthlyBudget,
        targetAmount: compounding.targetAmount ?? 3000000000,
        years: compounding.years ?? Math.max(5, allocation.yearsToRetirement || 15),
        cashPct: allocation.allocation.cashPct,
        fixedPct: allocation.allocation.fixedPct,
        equityPct: allocation.allocation.equityPct,
    };
}

export default function InvestorSpace({
    blueprints,
    disciplineLogs,
    assetClasses,
}: InvestorSpaceProps) {
    const latestSim = useMemo(() => readLatestSimulation(), []);
    const [signOnSave, setSignOnSave] = useState<boolean>(true);

    const blueprintForm = useForm({
        profile_age: latestSim.age,
        burden_category: latestSim.burdenCategory,
        monthly_budget: latestSim.monthlyBudget,
        target_future_value: latestSim.targetAmount,
        target_horizon_years: latestSim.years,
        allocation_cash_pct: latestSim.cashPct,
        allocation_fixed_pct: latestSim.fixedPct,
        allocation_equity_pct: latestSim.equityPct,
        behavioral_contract_signed: signOnSave,
    });

    const todayIso = new Date().toISOString().slice(0, 10);
    const logForm = useForm({
        log_date: todayIso,
        nominal_invested: latestSim.monthlyBudget,
        target_asset_class: 'INDEX_STOCK' as TargetAssetCode,
        disciplined_status: true,
        emotional_state: 'Tenang' as EmotionalState,
    });

    const logStats = useMemo(() => {
        const totalInvested = disciplineLogs.reduce(
            (sum, item) => sum + (Number(item.nominal_invested) || 0),
            0,
        );
        const compliantCount = disciplineLogs.filter((item) => item.disciplined_status).length;
        const compliancePct =
            disciplineLogs.length > 0 ? Math.round((compliantCount / disciplineLogs.length) * 100) : 0;

        return { totalInvested, compliancePct, count: disciplineLogs.length };
    }, [disciplineLogs]);

    function handleSaveBlueprint(e: FormEvent) {
        e.preventDefault();
        blueprintForm.transform((data) => ({
            ...data,
            behavioral_contract_signed: signOnSave,
        }));
        blueprintForm.post('/blueprint');
    }

    function handleSaveLog(e: FormEvent) {
        e.preventDefault();
        logForm.post('/habit-logs', {
            onSuccess: () => logForm.reset('nominal_invested'),
        });
    }

    return (
        <AppLayout>
            <Head title="Ruang Investor — Blueprint & Habit Tracker" />

            <div className="space-y-8">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                            Ruang Investor Pribadi
                        </p>
                        <h1 className="mt-1 text-2xl font-bold text-slate-900">
                            Blueprint Keuangan, Self-Contract &amp; Habit Tracker
                        </h1>
                        <p className="mt-1 text-sm text-slate-600">
                            Simpan rencana investasi dari simulator, tandatangani janji anti-panic selling, dan catat kedisiplinan bulanan Anda.
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                        Ubah Simulasi di Kalkulator
                    </Link>
                </div>

                {/* Section 1: Save Blueprint from Simulation */}
                <div className="grid gap-6 lg:grid-cols-12">
                    <form
                        onSubmit={handleSaveBlueprint}
                        className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 lg:col-span-5"
                    >
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Simpan Blueprint Baru</h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Angka awal otomatis diambil dari simulasi terakhir Anda di halaman Simulasi.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs">
                            <div className="rounded bg-slate-50 p-3">
                                <span className="text-slate-500">Usia &amp; Horison</span>
                                <p className="mt-0.5 font-semibold text-slate-900">
                                    {blueprintForm.data.profile_age} th ({blueprintForm.data.target_horizon_years} thn)
                                </p>
                            </div>
                            <div className="rounded bg-slate-50 p-3">
                                <span className="text-slate-500">Alokasi (Kas / SBN / Saham)</span>
                                <p className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                                    {blueprintForm.data.allocation_cash_pct}% / {blueprintForm.data.allocation_fixed_pct}% /{' '}
                                    {blueprintForm.data.allocation_equity_pct}%
                                </p>
                            </div>
                        </div>

                        <CurrencyInput
                            id="bp-budget"
                            label="Setoran Bulanan"
                            value={blueprintForm.data.monthly_budget}
                            min={10000}
                            step={50000}
                            onChange={(val) => blueprintForm.setData('monthly_budget', val)}
                        />
                        {blueprintForm.errors.monthly_budget && (
                            <p className="text-xs text-red-600">{blueprintForm.errors.monthly_budget}</p>
                        )}

                        <CurrencyInput
                            id="bp-target"
                            label="Target Dana Masa Depan"
                            value={blueprintForm.data.target_future_value}
                            min={1000000}
                            step={100000000}
                            onChange={(val) => blueprintForm.setData('target_future_value', val)}
                        />
                        {blueprintForm.errors.target_future_value && (
                            <p className="text-xs text-red-600">{blueprintForm.errors.target_future_value}</p>
                        )}

                        <label className="flex cursor-pointer items-start gap-2.5 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                            <input
                                type="checkbox"
                                checked={signOnSave}
                                onChange={(e) => setSignOnSave(e.target.checked)}
                                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600"
                            />
                            <span>
                                <strong>Tandatangani Behavioral Self-Contract:</strong> Saya berjanji tetap disiplin dan tidak panik menjual saat pasar modal terkoreksi.
                            </span>
                        </label>

                        <button
                            type="submit"
                            disabled={blueprintForm.processing}
                            className="w-full rounded-md bg-emerald-600 px-4 py-2.5 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                            {blueprintForm.processing ? 'Menyimpan...' : 'Simpan Blueprint ke Akun'}
                        </button>
                    </form>

                    {/* Saved Blueprints List */}
                    <div className="space-y-4 lg:col-span-7">
                        <h2 className="text-base font-bold text-slate-900">
                            Blueprint Tersimpan ({blueprints.length})
                        </h2>

                        {blueprints.length === 0 ? (
                            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
                                Belum ada Blueprint tersimpan. Gunakan form di samping untuk menyimpan rencana pertama Anda.
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {blueprints.map((bp) => {
                                    const burdenLabel =
                                        ENGINE_CONSTANTS.BURDEN_LABELS[bp.burden_category] ?? 'Lajang';

                                    return (
                                        <div
                                            key={bp.id}
                                            className="space-y-3 rounded-lg border border-slate-200 bg-white p-4"
                                        >
                                            <div className="flex flex-wrap items-start justify-between gap-2">
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900">
                                                        Rencana Usia {bp.profile_age} Thn &bull; {burdenLabel}
                                                    </p>
                                                    <p className="text-xs text-slate-500 tabular-nums">
                                                        Setoran {formatIDR(Number(bp.monthly_budget))}/bln &bull; Target{' '}
                                                        {formatIDR(Number(bp.target_future_value))} ({bp.target_horizon_years}{' '}
                                                        thn)
                                                    </p>
                                                </div>
                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                                        bp.behavioral_contract_signed
                                                            ? 'bg-emerald-100 text-emerald-800'
                                                            : 'bg-amber-100 text-amber-800'
                                                    }`}
                                                >
                                                    {bp.behavioral_contract_signed
                                                        ? 'Kontrak Ditandatangani'
                                                        : 'Belum Tanda Tangan'}
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
                                                <span className="text-slate-600 tabular-nums">
                                                    Alokasi: Kas {Number(bp.allocation_cash_pct)}% &bull; SBN{' '}
                                                    {Number(bp.allocation_fixed_pct)}% &bull; Ekuitas{' '}
                                                    {Number(bp.allocation_equity_pct)}%
                                                </span>

                                                <div className="flex flex-wrap items-center gap-2">
                                                    {!bp.behavioral_contract_signed && (
                                                        <button
                                                            type="button"
                                                            onClick={() => router.post(`/blueprint/${bp.id}/sign-contract`)}
                                                            className="rounded border border-emerald-600 px-2.5 py-1 font-medium text-emerald-700 hover:bg-emerald-50"
                                                        >
                                                            Tandatangani Kontrak
                                                        </button>
                                                    )}
                                                    <Link
                                                        href={`/blueprint/${bp.id}/print`}
                                                        className="rounded border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
                                                    >
                                                        Cetak A4
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => router.delete(`/blueprint/${bp.id}`)}
                                                        className="rounded border border-red-200 px-2.5 py-1 font-medium text-red-700 hover:bg-red-50"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Section 2: Consistency Habit Tracker */}
                <div className="space-y-5 border-t border-slate-200 pt-8">
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-lg border border-slate-200 bg-white p-4">
                            <p className="text-xs text-slate-500">Total Dana Disetor Tercatat</p>
                            <p className="mt-1 text-xl font-bold text-emerald-700 tabular-nums">
                                {formatIDR(logStats.totalInvested)}
                            </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-white p-4">
                            <p className="text-xs text-slate-500">Tingkat Kepatuhan Rencana</p>
                            <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">
                                {logStats.compliancePct}%
                            </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-white p-4">
                            <p className="text-xs text-slate-500">Jumlah Catatan Kebiasaan</p>
                            <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">
                                {logStats.count} kali
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-12">
                        <form
                            onSubmit={handleSaveLog}
                            className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 lg:col-span-5"
                        >
                            <h2 className="text-base font-bold text-slate-900">Catat Setoran &amp; Emosi (Habit Tracker)</h2>

                            <div className="space-y-1.5">
                                <label htmlFor="log-date" className="block text-xs font-medium text-slate-700">
                                    Tanggal Setoran
                                </label>
                                <input
                                    id="log-date"
                                    type="date"
                                    max={todayIso}
                                    value={logForm.data.log_date}
                                    onChange={(e) => logForm.setData('log_date', e.target.value)}
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                                />
                                {logForm.errors.log_date && (
                                    <p className="text-xs text-red-600">{logForm.errors.log_date}</p>
                                )}
                            </div>

                            <CurrencyInput
                                id="log-nominal"
                                label="Nominal yang Disetor"
                                value={logForm.data.nominal_invested}
                                min={10000}
                                step={50000}
                                onChange={(val) => logForm.setData('nominal_invested', val)}
                            />
                            {logForm.errors.nominal_invested && (
                                <p className="text-xs text-red-600">{logForm.errors.nominal_invested}</p>
                            )}

                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <label htmlFor="log-asset" className="block text-xs font-medium text-slate-700">
                                        Instrumen Tujuan
                                    </label>
                                    <select
                                        id="log-asset"
                                        value={logForm.data.target_asset_class}
                                        onChange={(e) =>
                                            logForm.setData('target_asset_class', e.target.value as TargetAssetCode)
                                        }
                                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                                    >
                                        {(assetClasses.length > 0
                                            ? assetClasses.map((a) => ({ code: a.code, label: a.name }))
                                            : ASSET_CODES
                                        ).map((opt) => (
                                            <option key={opt.code} value={opt.code}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="log-emotion" className="block text-xs font-medium text-slate-700">
                                        Kondisi Emosi Saat Menyetor
                                    </label>
                                    <select
                                        id="log-emotion"
                                        value={logForm.data.emotional_state}
                                        onChange={(e) =>
                                            logForm.setData('emotional_state', e.target.value as EmotionalState)
                                        }
                                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                                    >
                                        {EMOTIONAL_STATES.map((emotion) => (
                                            <option key={emotion} value={emotion}>
                                                {emotion}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={logForm.data.disciplined_status}
                                    onChange={(e) => logForm.setData('disciplined_status', e.target.checked)}
                                    className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
                                />
                                <span>Setoran ini patuh sesuai rencana awal (tidak FOMO)</span>
                            </label>

                            <button
                                type="submit"
                                disabled={logForm.processing}
                                className="w-full rounded-md bg-emerald-600 px-4 py-2.5 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                            >
                                {logForm.processing ? 'Mencatat...' : 'Simpan Catatan Kebiasaan'}
                            </button>
                        </form>

                        <div className="space-y-3 lg:col-span-7">
                            <h2 className="text-base font-bold text-slate-900">Riwayat Catatan Kebiasaan</h2>

                            {disciplineLogs.length === 0 ? (
                                <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
                                    Belum ada catatan setoran. Catat setoran bulan ini untuk melacak kedisiplinan Anda.
                                </div>
                            ) : (
                                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                                    <table className="w-full text-left text-xs">
                                        <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                                            <tr>
                                                <th className="px-4 py-2.5 font-medium">Tanggal</th>
                                                <th className="px-4 py-2.5 font-medium">Instrumen</th>
                                                <th className="px-4 py-2.5 font-medium">Nominal</th>
                                                <th className="px-4 py-2.5 font-medium">Emosi</th>
                                                <th className="px-4 py-2.5 font-medium">Status</th>
                                                <th className="px-4 py-2.5 text-right font-medium">Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {disciplineLogs.map((log) => (
                                                <tr key={log.id}>
                                                    <td className="px-4 py-2.5 tabular-nums">
                                                        {log.log_date.slice(0, 10)}
                                                    </td>
                                                    <td className="px-4 py-2.5 font-medium text-slate-900">
                                                        {log.target_asset_class}
                                                    </td>
                                                    <td className="px-4 py-2.5 tabular-nums">
                                                        {formatIDR(Number(log.nominal_invested))}
                                                    </td>
                                                    <td className="px-4 py-2.5">{log.emotional_state}</td>
                                                    <td className="px-4 py-2.5">
                                                        <span
                                                            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                                                                log.disciplined_status
                                                                    ? 'bg-emerald-100 text-emerald-800'
                                                                    : 'bg-amber-100 text-amber-800'
                                                            }`}
                                                        >
                                                            {log.disciplined_status ? 'Disiplin' : 'Melenceng'}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-2.5 text-right">
                                                        <button
                                                            type="button"
                                                            onClick={() => router.delete(`/habit-logs/${log.id}`)}
                                                            className="text-red-600 hover:underline"
                                                        >
                                                            Hapus
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <PojkDisclaimer compact />
            </div>
        </AppLayout>
    );
}
