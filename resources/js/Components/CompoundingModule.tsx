import { useMemo, useState } from 'react';
import {
    ENGINE_CONSTANTS,
    calculateLatteFactor,
    calculateReverseGoal,
    evaluateRealityCheck,
    formatIDR,
    simulateForwardDCA,
} from '../financial-engine';
import type { CompoundingState } from '../types';
import CurrencyInput from './CurrencyInput';
import DcaChart from './DcaChart';
import PojkDisclaimer from './PojkDisclaimer';

type CompoundingSubTab = 'forward' | 'reverse' | 'latte';

const SUB_TABS: ReadonlyArray<{ id: CompoundingSubTab; label: string }> = [
    { id: 'forward', label: 'Simulasi Nabung Rutin' },
    { id: 'reverse', label: 'Hitung Target Dana Impian' },
    { id: 'latte', label: 'Cek Dampak Jajan Harian' },
];

interface CompoundingModuleProps {
    currentAge: number;
    state: CompoundingState;
    onChange: (next: CompoundingState) => void;
    onResyncFromProfiler: () => void;
}

export default function CompoundingModule({
    currentAge,
    state,
    onChange,
    onResyncFromProfiler,
}: CompoundingModuleProps) {
    const [mode, setMode] = useState<CompoundingSubTab>('forward');

    const forwardSimulation = useMemo(
        () =>
            simulateForwardDCA({
                currentAge,
                monthlyContribution: state.monthlyContribution,
                annualReturnPct: state.annualReturnPct,
                years: state.years,
                stepUpPct: state.stepUpPct,
                inflationPct: state.inflationPct,
                targetFutureValue: state.targetAmount,
            }),
        [
            currentAge,
            state.monthlyContribution,
            state.annualReturnPct,
            state.years,
            state.stepUpPct,
            state.inflationPct,
            state.targetAmount,
        ],
    );

    const reverseGoal = useMemo(
        () =>
            calculateReverseGoal({
                targetAmount: state.targetAmount,
                annualReturnPct: state.annualReturnPct,
                years: state.years,
            }),
        [state.targetAmount, state.annualReturnPct, state.years],
    );

    const latteFactor = useMemo(
        () =>
            calculateLatteFactor({
                dailyExpense: state.dailyExpense,
                annualReturnPct: state.annualReturnPct,
                inflationPct: state.inflationPct,
            }),
        [state.dailyExpense, state.annualReturnPct, state.inflationPct],
    );

    const realityCheck = useMemo(() => evaluateRealityCheck(state.annualReturnPct), [state.annualReturnPct]);

    const retirementComparison = useMemo(() => {
        const formalAge = ENGINE_CONSTANTS.FORMAL_RETIREMENT_AGE;
        const freedomAge = forwardSimulation.estimatedFreedomAge;

        if (freedomAge === null) {
            return {
                badge: 'Belum Tercapai',
                badgeClass: 'bg-amber-100 text-amber-800',
                message: `Target belum tercapai dalam ${state.years} tahun. Coba tambah lama menabung, setoran bulanan, atau step-up tahunan.`,
            };
        }

        const gap = formalAge - freedomAge;
        if (gap > 0) {
            return {
                badge: `${gap} Thn Lebih Cepat`,
                badgeClass: 'bg-emerald-100 text-emerald-800',
                message: `Tercapai di usia ${freedomAge} tahun — ${gap} tahun lebih cepat sebelum batas pensiun formal (${formalAge} tahun).`,
            };
        }

        if (gap === 0) {
            return {
                badge: 'Tepat Usia Pensiun',
                badgeClass: 'bg-emerald-100 text-emerald-800',
                message: `Tercapai tepat pada usia pensiun formal (${formalAge} tahun).`,
            };
        }

        return {
            badge: `Lewat ${Math.abs(gap)} Thn`,
            badgeClass: 'bg-amber-100 text-amber-800',
            message: `Tercapai di usia ${freedomAge} tahun (${Math.abs(gap)} tahun setelah usia pensiun formal ${formalAge} tahun).`,
        };
    }, [forwardSimulation.estimatedFreedomAge, state.years]);

    const zoneBadgeClass =
        realityCheck.zone === 'GREEN'
            ? 'bg-emerald-100 text-emerald-800'
            : realityCheck.zone === 'YELLOW'
              ? 'bg-amber-100 text-amber-800'
              : 'bg-red-100 text-red-800';

    const zoneFillClass =
        realityCheck.zone === 'GREEN'
            ? 'bg-emerald-500'
            : realityCheck.zone === 'YELLOW'
              ? 'bg-amber-500'
              : 'bg-red-600';

    function updateField<K extends keyof CompoundingState>(
        key: K,
        value: CompoundingState[K],
        breaksSync = false,
    ) {
        onChange({
            ...state,
            [key]: value,
            syncedFromProfiler: breaksSync ? false : state.syncedFromProfiler,
        });
    }

    return (
        <section id="modul-compounding" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    {SUB_TABS.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setMode(tab.id)}
                            className={`rounded-md px-3.5 py-2 text-xs font-medium transition ${
                                mode === tab.id
                                    ? 'bg-emerald-600 text-white'
                                    : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-2 text-xs">
                    {state.syncedFromProfiler ? (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
                            Tersinkron otomatis dengan Modul A (Usia {currentAge} th)
                        </span>
                    ) : (
                        <button
                            type="button"
                            onClick={onResyncFromProfiler}
                            className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-gray-700 hover:bg-gray-50"
                        >
                            Samakan Ulang dengan Modul A
                        </button>
                    )}
                </div>
            </div>

            {mode === 'forward' && (
                <div className="grid gap-6 lg:grid-cols-12">
                    <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-4">
                        <CurrencyInput
                            id="forward-monthly"
                            label="Tabungan Rutin per Bulan"
                            value={state.monthlyContribution}
                            min={0}
                            step={100000}
                            onChange={(val) => updateField('monthlyContribution', val, true)}
                        />

                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs font-medium text-gray-700">Tambah Setoran Tiap Tahun</label>
                                <span className="text-xs font-semibold text-gray-900 tabular-nums">
                                    +{state.stepUpPct}% / thn
                                </span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={15}
                                step={1}
                                value={state.stepUpPct}
                                onChange={(e) => updateField('stepUpPct', Number(e.target.value))}
                                className="w-full accent-emerald-600"
                            />
                            <p className="text-xs text-gray-500">Misal ikut naik 5% setiap kali gaji tahunan naik.</p>
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs font-medium text-gray-700">Lama Menabung</label>
                                <span className="text-xs font-semibold text-gray-900 tabular-nums">
                                    {state.years} tahun (s/d usia {currentAge + state.years} th)
                                </span>
                            </div>
                            <input
                                type="range"
                                min={5}
                                max={45}
                                step={1}
                                value={state.years}
                                onChange={(e) => updateField('years', Number(e.target.value), true)}
                                className="w-full accent-emerald-600"
                            />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs font-medium text-gray-700">Perkiraan Keuntungan</label>
                                <span className="text-xs font-semibold text-gray-900 tabular-nums">
                                    {state.annualReturnPct}% / thn
                                </span>
                            </div>
                            <input
                                type="range"
                                min={3}
                                max={25}
                                step={0.5}
                                value={state.annualReturnPct}
                                onChange={(e) => updateField('annualReturnPct', Number(e.target.value), true)}
                                className="w-full accent-emerald-600"
                            />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs font-medium text-gray-700">Asumsi Inflasi Tahunan</label>
                                <span className="text-xs font-semibold text-gray-900 tabular-nums">
                                    {state.inflationPct}% / thn
                                </span>
                            </div>
                            <input
                                type="range"
                                min={2}
                                max={8}
                                step={0.5}
                                value={state.inflationPct}
                                onChange={(e) => updateField('inflationPct', Number(e.target.value))}
                                className="w-full accent-emerald-600"
                            />
                        </div>

                        <CurrencyInput
                            id="forward-target"
                            label="Target Dana Pensiun / Impian"
                            value={state.targetAmount}
                            min={0}
                            step={100000000}
                            onChange={(val) => updateField('targetAmount', val)}
                        />

                        <div className="space-y-2 rounded-md border border-gray-200 bg-gray-50 p-3.5">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-gray-700">Cek Kewajaran Target</span>
                                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${zoneBadgeClass}`}>
                                    {realityCheck.statusLabel}
                                </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                                <div
                                    className={`h-full transition-all duration-300 ${zoneFillClass}`}
                                    style={{ width: `${realityCheck.barFillPct}%` }}
                                />
                            </div>
                            <p
                                className={`text-xs leading-relaxed ${
                                    realityCheck.isUnrealisticAlert ? 'font-medium text-red-700' : 'text-gray-600'
                                }`}
                            >
                                {realityCheck.message}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-8">
                        <div className="grid gap-3 sm:grid-cols-3">
                            <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                                <p className="text-xs text-gray-500">Uang yang Anda Setor</p>
                                <p className="mt-1 text-base font-bold text-gray-900 tabular-nums sm:text-lg">
                                    {formatIDR(forwardSimulation.finalPrincipal)}
                                </p>
                                <p className="mt-0.5 text-xs text-gray-400">Modal dari kantong sendiri</p>
                            </div>
                            <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                                <p className="text-xs text-gray-500">Hasil Akhir (Angka Rekening)</p>
                                <p className="mt-1 text-base font-bold text-emerald-700 tabular-nums sm:text-lg">
                                    {formatIDR(forwardSimulation.finalNominal)}
                                </p>
                                <p className="mt-0.5 text-xs text-gray-400">Modal + bunga berbunga</p>
                            </div>
                            <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                                <p className="text-xs text-gray-500">Nilai Beli Sebenarnya</p>
                                <p className="mt-1 text-base font-bold text-amber-700 tabular-nums sm:text-lg">
                                    {formatIDR(forwardSimulation.finalReal)}
                                </p>
                                <p className="mt-0.5 text-xs text-gray-400">
                                    Setara harga hari ini (inflasi {state.inflationPct}%)
                                </p>
                            </div>
                        </div>

                        <DcaChart
                            labels={forwardSimulation.labels}
                            principalSeries={forwardSimulation.principalSeries}
                            nominalSeries={forwardSimulation.nominalSeries}
                            realSeries={forwardSimulation.realSeries}
                        />

                        <div className="space-y-3">
                            <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-xs leading-relaxed text-gray-700">
                                <span className="font-semibold text-gray-900">Intinya untuk Anda:</span> Selama{' '}
                                {state.years} tahun, uang pribadi yang Anda keluarkan adalah{' '}
                                <strong>{formatIDR(forwardSimulation.finalPrincipal)}</strong>, lalu bunga majemuk
                                menambahkan keuntungan sebesar{' '}
                                <strong className="text-emerald-700">
                                    {formatIDR(forwardSimulation.totalInterestEarned)}
                                </strong>
                                .
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-gray-200 bg-white px-4 py-2.5 text-xs">
                                <span className="text-gray-700">{retirementComparison.message}</span>
                                <span className={`rounded-full px-2.5 py-0.5 font-medium ${retirementComparison.badgeClass}`}>
                                    {retirementComparison.badge}
                                </span>
                            </div>

                            <PojkDisclaimer compact />
                        </div>
                    </div>
                </div>
            )}

            {mode === 'reverse' && (
                <div className="grid gap-6 lg:grid-cols-12">
                    <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-5">
                        <h3 className="text-base font-bold text-gray-900">
                            Ingin Punya Dana Berapa? Hitung Setorannya
                        </h3>
                        <p className="text-xs leading-relaxed text-gray-600">
                            Masukkan target dana pensiun, dana pendidikan, atau rumah impian Anda untuk mengetahui berapa yang perlu disisihkan mulai hari ini.
                        </p>
                        <CurrencyInput
                            id="reverse-target"
                            label="Target Dana Impian"
                            value={state.targetAmount}
                            min={1000000}
                            step={100000000}
                            onChange={(val) => updateField('targetAmount', val)}
                        />
                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs font-medium text-gray-700">Waktu yang Tersedia</label>
                                <span className="text-xs font-semibold text-gray-900 tabular-nums">
                                    {state.years} tahun
                                </span>
                            </div>
                            <input
                                type="range"
                                min={1}
                                max={45}
                                step={1}
                                value={state.years}
                                onChange={(e) => updateField('years', Number(e.target.value), true)}
                                className="w-full accent-emerald-600"
                            />
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs font-medium text-gray-700">Perkiraan Keuntungan per Tahun</label>
                                <span className="text-xs font-semibold text-gray-900 tabular-nums">
                                    {state.annualReturnPct}% / thn
                                </span>
                            </div>
                            <input
                                type="range"
                                min={3}
                                max={20}
                                step={0.5}
                                value={state.annualReturnPct}
                                onChange={(e) => updateField('annualReturnPct', Number(e.target.value), true)}
                                className="w-full accent-emerald-600"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col justify-between space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-7">
                        <div className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
                                    <p className="text-xs text-gray-500">Perlu Ditabung Tiap Bulan</p>
                                    <p className="mt-1 text-2xl font-bold text-gray-900 tabular-nums">
                                        {formatIDR(reverseGoal.monthlyRequired)}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">Disiplin rutin setiap gajian</p>
                                </div>
                                <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
                                    <p className="text-xs text-gray-500">Atau Setara per Hari</p>
                                    <p className="mt-1 text-2xl font-bold text-emerald-700 tabular-nums">
                                        {formatIDR(reverseGoal.dailyRequired)}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">Sisihan harian (basis 30 hari/bulan)</p>
                                </div>
                            </div>
                            <div className="rounded-md border border-gray-200 bg-gray-50 p-4 text-xs leading-relaxed text-gray-700">
                                <span className="font-semibold text-gray-900">Intinya untuk Anda:</span> Untuk
                                mengumpulkan <strong>{formatIDR(state.targetAmount)}</strong> dalam {state.years} tahun,
                                uang pribadi yang Anda setor hanya{' '}
                                <strong>{formatIDR(reverseGoal.totalPrincipalNeeded)}</strong>, sedangkan sisanya
                                sebesar{' '}
                                <strong className="text-emerald-700">
                                    {formatIDR(reverseGoal.compoundingContribution)} ({reverseGoal.compoundingSharePct}%)
                                </strong>{' '}
                                berasal dari pertumbuhan bunga berbunga.
                            </div>
                        </div>

                        <PojkDisclaimer compact />
                    </div>
                </div>
            )}

            {mode === 'latte' && (
                <div className="space-y-4">
                    <div className="grid gap-6 lg:grid-cols-12">
                        <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-4">
                            <h3 className="text-base font-bold text-gray-900">Cek Dampak Pengeluaran Kecil Harian</h3>
                            <p className="text-xs leading-relaxed text-gray-600">
                                Misalnya uang jajan kopi, rokok, atau ongkir harian Rp35.000/hari. Lihat nilainya jika rutin diinvestasikan jangka panjang.
                            </p>
                            <CurrencyInput
                                id="latte-daily"
                                label="Pengeluaran Harian (per hari)"
                                value={state.dailyExpense}
                                min={0}
                                step={5000}
                                onChange={(val) => updateField('dailyExpense', val)}
                            />
                            <div className="space-y-1 rounded-md border border-gray-200 bg-gray-50 p-3.5 text-xs text-gray-600">
                                <div className="flex justify-between">
                                    <span>Total Sebulan:</span>
                                    <strong className="text-gray-900 tabular-nums">
                                        {formatIDR(latteFactor.monthlyEquivalent)}
                                    </strong>
                                </div>
                                <div className="flex justify-between">
                                    <span>Total Setahun:</span>
                                    <strong className="text-gray-900 tabular-nums">
                                        {formatIDR(latteFactor.yearlyEquivalent)}
                                    </strong>
                                </div>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
                            {latteFactor.projections.map((proj) => (
                                <div
                                    key={proj.years}
                                    className="flex flex-col justify-between space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
                                >
                                    <div>
                                        <span className="inline-flex items-center rounded-full border border-gray-300 bg-white px-2.5 py-0.5 text-xs font-medium text-gray-700">
                                            Jika Rutin {proj.years} Tahun
                                        </span>
                                        <p className="mt-3 text-xs text-gray-500">Bisa Berkembang Menjadi</p>
                                        <p className="mt-1 text-xl font-bold text-emerald-700 tabular-nums">
                                            {formatIDR(proj.futureValue)}
                                        </p>
                                    </div>
                                    <div className="space-y-1 border-t border-gray-100 pt-3 text-xs text-gray-500">
                                        <div className="flex justify-between">
                                            <span>Uang Disetor</span>
                                            <span className="font-medium text-gray-800 tabular-nums">
                                                {formatIDR(proj.totalPrincipal)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Setara Nilai Hari Ini</span>
                                            <span className="font-medium text-amber-700 tabular-nums">
                                                {formatIDR(proj.realValue)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <PojkDisclaimer compact />
                </div>
            )}
        </section>
    );
}
