import { useEffect, useMemo, useState } from 'react';
import {
    calculateLatteFactor,
    calculateReverseGoal,
    evaluateRealityCheck,
    formatIDR,
    simulateForwardDCA,
} from '../financial-engine';
import type { ProfileSyncPayload } from '../types';
import DcaChart from './DcaChart';

type CompoundingSubTab = 'forward' | 'reverse' | 'latte';

const SUB_TABS: ReadonlyArray<{ id: CompoundingSubTab; label: string }> = [
    { id: 'forward', label: 'Simulasi Nabung Rutin' },
    { id: 'reverse', label: 'Hitung Target Dana Impian' },
    { id: 'latte', label: 'Cek Dampak Jajan Harian' },
];

interface CompoundingModuleProps {
    profileSync: ProfileSyncPayload;
}

export default function CompoundingModule({ profileSync }: CompoundingModuleProps) {
    const [mode, setMode] = useState<CompoundingSubTab>('forward');
    const [currentAge, setCurrentAge] = useState<number>(profileSync.age);
    const [monthlyContribution, setMonthlyContribution] = useState<number>(profileSync.monthlyBudget);
    const [annualReturnPct, setAnnualReturnPct] = useState<number>(profileSync.expectedReturnPct);
    const [years, setYears] = useState<number>(profileSync.years);
    const [stepUpPct, setStepUpPct] = useState<number>(5);
    const [targetAmount, setTargetAmount] = useState<number>(3000000000);
    const [dailyExpense, setDailyExpense] = useState<number>(35000);

    useEffect(() => {
        setCurrentAge(profileSync.age);
        setMonthlyContribution(profileSync.monthlyBudget);
        setAnnualReturnPct(profileSync.expectedReturnPct);
        setYears(profileSync.years);
    }, [profileSync]);

    const forwardSimulation = useMemo(
        () =>
            simulateForwardDCA({
                currentAge,
                monthlyContribution,
                annualReturnPct,
                years,
                stepUpPct,
                targetFutureValue: targetAmount,
            }),
        [currentAge, monthlyContribution, annualReturnPct, years, stepUpPct, targetAmount],
    );

    const reverseGoal = useMemo(
        () =>
            calculateReverseGoal({
                targetAmount,
                annualReturnPct,
                years,
            }),
        [targetAmount, annualReturnPct, years],
    );

    const latteFactor = useMemo(
        () =>
            calculateLatteFactor({
                dailyExpense,
                annualReturnPct,
            }),
        [dailyExpense, annualReturnPct],
    );

    const realityCheck = useMemo(() => evaluateRealityCheck(annualReturnPct), [annualReturnPct]);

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

    return (
        <section id="modul-compounding" className="scroll-mt-10">
            <div className="mb-5 max-w-2xl space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    Langkah 2 &bull; Simulasi Hasil Menabung Rutin
                </p>
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    Berapa Hasil Tabungan Rutin Anda di Masa Depan?
                </h2>
                <p className="text-sm text-gray-600">
                    Lihat bagaimana uang kecil yang ditabung rutin berkembang lewat bunga berbunga (compounding), lengkap dengan hitungan kenaikan harga barang (inflasi 3,5%/thn).
                </p>
            </div>

            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                        {SUB_TABS.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setMode(tab.id)}
                                className={`rounded-md px-3.5 py-2 text-xs font-medium ${
                                    mode === tab.id
                                        ? 'bg-emerald-600 text-white'
                                        : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="text-xs text-gray-500">
                        Memperhitungkan inflasi: <span className="font-medium text-gray-800">3,5% per tahun</span>
                    </div>
                </div>

                {mode === 'forward' && (
                    <div className="grid gap-6 lg:grid-cols-12">
                        <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-4">
                            <div className="space-y-1">
                                <label className="block text-xs font-medium text-gray-700">
                                    Tabungan Rutin per Bulan (Rp)
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    step={100000}
                                    value={monthlyContribution}
                                    onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value) || 0))}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 tabular-nums focus:border-emerald-600 focus:outline-none"
                                />
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between">
                                    <label className="text-xs font-medium text-gray-700">Tambah Setoran Tiap Tahun</label>
                                    <span className="text-xs font-semibold text-gray-900 tabular-nums">+{stepUpPct}% / thn</span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={15}
                                    step={1}
                                    value={stepUpPct}
                                    onChange={(e) => setStepUpPct(Number(e.target.value))}
                                    className="w-full accent-emerald-600"
                                />
                                <p className="text-xs text-gray-500">Misal ikut naik 5% setiap kali gaji tahunan naik.</p>
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between">
                                    <label className="text-xs font-medium text-gray-700">Lama Menabung</label>
                                    <span className="text-xs font-semibold text-gray-900 tabular-nums">{years} tahun</span>
                                </div>
                                <input
                                    type="range"
                                    min={5}
                                    max={45}
                                    step={1}
                                    value={years}
                                    onChange={(e) => setYears(Number(e.target.value))}
                                    className="w-full accent-emerald-600"
                                />
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between">
                                    <label className="text-xs font-medium text-gray-700">Perkiraan Keuntungan per Tahun</label>
                                    <span className="text-xs font-semibold text-gray-900 tabular-nums">{annualReturnPct}% / thn</span>
                                </div>
                                <input
                                    type="range"
                                    min={3}
                                    max={25}
                                    step={0.5}
                                    value={annualReturnPct}
                                    onChange={(e) => setAnnualReturnPct(Number(e.target.value))}
                                    className="w-full accent-emerald-600"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="block text-xs font-medium text-gray-700">
                                    Target Dana Pensiun / Impian (Rp)
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    step={100000000}
                                    value={targetAmount}
                                    onChange={(e) => setTargetAmount(Math.max(0, Number(e.target.value) || 0))}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 tabular-nums focus:border-emerald-600 focus:outline-none"
                                />
                            </div>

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
                                    <p className="mt-0.5 text-xs text-gray-400">Setara harga barang hari ini</p>
                                </div>
                            </div>

                            <DcaChart
                                labels={forwardSimulation.labels}
                                principalSeries={forwardSimulation.principalSeries}
                                nominalSeries={forwardSimulation.nominalSeries}
                                realSeries={forwardSimulation.realSeries}
                            />

                            <div className="space-y-2.5">
                                <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-xs leading-relaxed text-gray-700">
                                    <span className="font-semibold text-gray-900">Intinya untuk Anda:</span> Selama{' '}
                                    {years} tahun, uang pribadi yang Anda keluarkan adalah{' '}
                                    <strong>{formatIDR(forwardSimulation.finalPrincipal)}</strong>, lalu bunga majemuk
                                    menambahkan keuntungan sebesar{' '}
                                    <strong className="text-emerald-700">
                                        {formatIDR(forwardSimulation.totalInterestEarned)}
                                    </strong>
                                    .
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
                                    <span>
                                        Target tercapai di usia:{' '}
                                        <strong className="text-gray-900">
                                            {forwardSimulation.estimatedFreedomAge
                                                ? `${forwardSimulation.estimatedFreedomAge} tahun`
                                                : 'Belum tercapai pada jangka waktu ini'}
                                        </strong>
                                    </span>
                                    <span className="text-xs text-gray-400">Patokan usia pensiun formal: 56 tahun</span>
                                </div>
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
                            <div className="space-y-1">
                                <label className="block text-xs font-medium text-gray-700">Target Dana Impian (Rp)</label>
                                <input
                                    type="number"
                                    min={1000000}
                                    step={100000000}
                                    value={targetAmount}
                                    onChange={(e) => setTargetAmount(Math.max(0, Number(e.target.value) || 0))}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 tabular-nums focus:border-emerald-600 focus:outline-none"
                                />
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between">
                                    <label className="text-xs font-medium text-gray-700">Waktu yang Tersedia</label>
                                    <span className="text-xs font-semibold text-gray-900 tabular-nums">{years} tahun</span>
                                </div>
                                <input
                                    type="range"
                                    min={1}
                                    max={45}
                                    step={1}
                                    value={years}
                                    onChange={(e) => setYears(Number(e.target.value))}
                                    className="w-full accent-emerald-600"
                                />
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between">
                                    <label className="text-xs font-medium text-gray-700">Perkiraan Keuntungan per Tahun</label>
                                    <span className="text-xs font-semibold text-gray-900 tabular-nums">{annualReturnPct}% / thn</span>
                                </div>
                                <input
                                    type="range"
                                    min={3}
                                    max={20}
                                    step={0.5}
                                    value={annualReturnPct}
                                    onChange={(e) => setAnnualReturnPct(Number(e.target.value))}
                                    className="w-full accent-emerald-600"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col justify-center space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-7">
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
                                <span className="font-semibold text-gray-900">Intinya untuk Anda:</span> Untuk mengumpulkan{' '}
                                <strong>{formatIDR(targetAmount)}</strong> dalam {years} tahun, uang pribadi yang Anda setor
                                hanya <strong>{formatIDR(reverseGoal.totalPrincipalNeeded)}</strong>, sedangkan sisanya
                                sebesar{' '}
                                <strong className="text-emerald-700">
                                    {formatIDR(reverseGoal.compoundingContribution)} ({reverseGoal.compoundingSharePct}%)
                                </strong>{' '}
                                berasal dari pertumbuhan bunga berbunga.
                            </div>
                        </div>
                    </div>
                )}

                {mode === 'latte' && (
                    <div className="grid gap-6 lg:grid-cols-12">
                        <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-4">
                            <h3 className="text-base font-bold text-gray-900">Cek Dampak Pengeluaran Kecil Harian</h3>
                            <p className="text-xs leading-relaxed text-gray-600">
                                Misalnya uang jajan kopi, rokok, atau ongkir harian Rp35.000/hari. Lihat nilainya jika rutin diinvestasikan jangka panjang.
                            </p>
                            <div className="space-y-1">
                                <label className="block text-xs font-medium text-gray-700">
                                    Pengeluaran Harian (Rp / hari)
                                </label>
                                <input
                                    type="number"
                                    min={5000}
                                    step={5000}
                                    value={dailyExpense}
                                    onChange={(e) => setDailyExpense(Math.max(0, Number(e.target.value) || 0))}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 tabular-nums focus:border-emerald-600 focus:outline-none"
                                />
                            </div>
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
                )}
            </div>
        </section>
    );
}
