import { useMemo, useState } from 'react';
import type { ChartDataset } from 'chart.js';
import { comparePatientVsHasty, ENGINE_CONSTANTS, formatIDR } from '../financial-engine';
import CurrencyInput from './CurrencyInput';
import LineChart from './LineChart';

interface DisciplineComparisonCardProps {
    defaultMonthlyBudget: number;
    equityBenchmarkPct: number;
}

export default function DisciplineComparisonCard({
    defaultMonthlyBudget,
    equityBenchmarkPct,
}: DisciplineComparisonCardProps) {
    const [monthlyContribution, setMonthlyContribution] = useState<number>(defaultMonthlyBudget || 1000000);
    const [years, setYears] = useState<number>(30);
    const [hastyRoundTripsPerMonth, setHastyRoundTripsPerMonth] = useState<number>(8);

    const comparison = useMemo(
        () =>
            comparePatientVsHasty({
                monthlyContribution,
                years,
                annualMarketReturnPct: equityBenchmarkPct,
                hastyRoundTripsPerMonth,
            }),
        [monthlyContribution, years, equityBenchmarkPct, hastyRoundTripsPerMonth],
    );

    const datasets = useMemo<ChartDataset<'line', number[]>[]>(
        () => [
            {
                label: 'Nabung Rutin & Sabar',
                data: comparison.patientSeries,
                borderColor: '#059669',
                backgroundColor: 'rgba(5, 150, 105, 0.10)',
                fill: true,
                tension: 0.25,
            },
            {
                label: 'Sering Jual-Beli Harian (Tergerus Fee)',
                data: comparison.hastySeries,
                borderColor: '#dc2626',
                tension: 0.25,
            },
            {
                label: 'Total Uang yang Disetor',
                data: comparison.principalSeries,
                borderColor: '#6b7280',
                borderDash: [5, 5],
                tension: 0.25,
            },
        ],
        [comparison.patientSeries, comparison.hastySeries, comparison.principalSeries],
    );

    return (
        <div className="space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-gray-900">
                        Nabung Rutin &amp; Sabar vs Sering Jual-Beli Harian
                    </h3>
                    <p className="mt-1 text-xs text-gray-600">
                        Sama-sama menyetor rutin tiap bulan dengan acuan pasar {equityBenchmarkPct}%/thn, tetapi trader harian terus tergerus biaya broker ({ENGINE_CONSTANTS.BROKER_BUY_FEE_PCT}% beli + {ENGINE_CONSTANTS.BROKER_SELL_FEE_PCT}% jual) dan kesalahan momentum.
                    </p>
                </div>
                <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                    Horison 30–50 Tahun
                </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <CurrencyInput
                    id="discipline-monthly"
                    label="Setoran Rutin per Bulan"
                    value={monthlyContribution}
                    min={100000}
                    step={100000}
                    onChange={setMonthlyContribution}
                />

                <div className="space-y-1.5">
                    <div className="flex justify-between">
                        <label htmlFor="discipline-years" className="text-xs font-medium text-gray-700">
                            Jangka Waktu Menabung
                        </label>
                        <span className="text-xs font-bold text-gray-900 tabular-nums">{years} tahun</span>
                    </div>
                    <input
                        id="discipline-years"
                        type="range"
                        min={30}
                        max={50}
                        step={5}
                        value={years}
                        onChange={(e) => setYears(Number(e.target.value))}
                        className="w-full accent-emerald-600"
                    />
                    <div className="flex justify-between text-[11px] text-gray-400">
                        <span>30 th</span>
                        <span>40 th</span>
                        <span>50 th</span>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <div className="flex justify-between">
                        <label htmlFor="discipline-trips" className="text-xs font-medium text-gray-700">
                            Frekuensi Jual-Beli Trader
                        </label>
                        <span className="text-xs font-bold text-gray-900 tabular-nums">
                            {hastyRoundTripsPerMonth}x putaran / bln
                        </span>
                    </div>
                    <input
                        id="discipline-trips"
                        type="range"
                        min={1}
                        max={25}
                        step={1}
                        value={hastyRoundTripsPerMonth}
                        onChange={(e) => setHastyRoundTripsPerMonth(Number(e.target.value))}
                        className="w-full accent-emerald-600"
                    />
                    <div className="flex justify-between text-[11px] text-gray-400">
                        <span>1x/bln</span>
                        <span>12x/bln</span>
                        <span>25x/bln</span>
                    </div>
                </div>
            </div>

            <LineChart labels={comparison.labels} datasets={datasets} heightClass="h-72" />

            <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                    <p className="text-xs text-gray-500">Nabung Rutin &amp; Sabar</p>
                    <p className="mt-1 text-base font-bold text-emerald-700 tabular-nums sm:text-lg">
                        {formatIDR(comparison.finalPatientValue)}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">
                        Total fee hanya {formatIDR(comparison.patientFeesPaid)}
                    </p>
                </div>
                <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                    <p className="text-xs text-gray-500">Trader Harian</p>
                    <p className="mt-1 text-base font-bold text-red-700 tabular-nums sm:text-lg">
                        {formatIDR(comparison.finalHastyValue)}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">Dari modal {formatIDR(comparison.totalPrincipal)}</p>
                </div>
                <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
                    <p className="text-xs text-gray-500">Total Fee Trader Hangus</p>
                    <p className="mt-1 text-base font-bold text-gray-900 tabular-nums sm:text-lg">
                        {formatIDR(comparison.hastyFeesPaid)}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">Hilang karena sering keluar-masuk</p>
                </div>
            </div>

            <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-relaxed text-emerald-950">
                <span className="font-semibold">Intinya untuk Anda:</span> Dengan setoran yang sama selama{' '}
                <strong>{years} tahun</strong>, kebiasaan sering jual-beli membuat kekayaan Anda tertinggal sebesar{' '}
                <strong>{formatIDR(comparison.wealthAdvantage)}</strong> dibanding penabung rutin yang sabar.
            </div>
        </div>
    );
}
