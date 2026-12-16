import { useMemo, useState } from 'react';
import type { ChartDataset } from 'chart.js';
import { formatIDR, simulateCrisisRecovery } from '../financial-engine';
import type { HistoricalCrisis } from '../types';
import CurrencyInput from './CurrencyInput';
import LineChart from './LineChart';

interface CrisisTimeMachineCardProps {
    crises: HistoricalCrisis[];
    defaultMonthlyBudget: number;
}

export default function CrisisTimeMachineCard({
    crises,
    defaultMonthlyBudget,
}: CrisisTimeMachineCardProps) {
    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const [initialPortfolio, setInitialPortfolio] = useState<number>(10000000);
    const [dcaPerCheckpoint, setDcaPerCheckpoint] = useState<number>(defaultMonthlyBudget || 2000000);

    const selectedCrisis = crises[selectedIndex] ?? crises[0];

    const simulation = useMemo(() => {
        if (!selectedCrisis?.context_data) {
            return simulateCrisisRecovery();
        }

        return simulateCrisisRecovery({
            labels: selectedCrisis.context_data.labels,
            indexPoints: selectedCrisis.context_data.index_points,
            initialPortfolio,
            dcaPerCheckpoint,
        });
    }, [selectedCrisis, initialPortfolio, dcaPerCheckpoint]);

    const datasets = useMemo<ChartDataset<'line', number[]>[]>(
        () => [
            {
                label: 'Tetap Bertahan & Rutin Nabung',
                data: simulation.disciplinedSeries,
                borderColor: '#059669',
                backgroundColor: 'rgba(5, 150, 105, 0.10)',
                fill: true,
                tension: 0.25,
            },
            {
                label: 'Panik & Jual Rugi di Dasar',
                data: simulation.panicSellerSeries,
                borderColor: '#dc2626',
                borderDash: [5, 5],
                tension: 0.25,
            },
        ],
        [simulation.disciplinedSeries, simulation.panicSellerSeries],
    );

    if (!selectedCrisis) {
        return null;
    }

    return (
        <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900">
                        Mesin Waktu Krisis IHSG: Bagaimana Jika Pasar Tiba-tiba Anjlok?
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                        Pilih 3 krisis besar ekonomi Indonesia dan bandingkan hasil orang yang tetap sabar menabung vs yang panik menjual rugi di titik terbawah.
                    </p>
                </div>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    Data Sejarah IHSG
                </span>
            </div>

            <div className="flex flex-wrap gap-2">
                {crises.map((crisis, idx) => {
                    const isActive = idx === selectedIndex;

                    return (
                        <button
                            key={crisis.id}
                            type="button"
                            onClick={() => setSelectedIndex(idx)}
                            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                                isActive
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                        >
                            {crisis.crisis_name}
                        </button>
                    );
                })}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <CurrencyInput
                    id="crisis-initial"
                    label="Dana Awal Sebelum Krisis"
                    value={initialPortfolio}
                    min={0}
                    step={1000000}
                    onChange={setInitialPortfolio}
                />
                <CurrencyInput
                    id="crisis-dca"
                    label="Tambahan Setoran Tiap Periode Krisis"
                    value={dcaPerCheckpoint}
                    min={0}
                    step={500000}
                    onChange={setDcaPerCheckpoint}
                />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-red-100 px-2.5 py-0.5 font-medium text-red-800">
                    Pernah Anjlok Paling Dalam: {Number(selectedCrisis.ihsg_max_drawdown_pct).toFixed(1)}%
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                    Waktu Pulih Kembali: {selectedCrisis.recovery_duration_months} bulan
                </span>
            </div>

            <LineChart labels={simulation.labels} datasets={datasets} heightClass="h-64" />

            <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-xs text-slate-500">Tetap Bertahan &amp; Rutin Nabung</p>
                    <p className="mt-1 text-base font-bold text-emerald-700 tabular-nums sm:text-lg">
                        {formatIDR(simulation.finalDisciplinedValue)}
                    </p>
                </div>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-xs text-slate-500">Panik &amp; Jual Rugi di Dasar</p>
                    <p className="mt-1 text-base font-bold text-red-700 tabular-nums sm:text-lg">
                        {formatIDR(simulation.finalPanicValue)}
                    </p>
                </div>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-xs text-slate-500">Total Uang yang Disetor</p>
                    <p className="mt-1 text-base font-bold text-slate-900 tabular-nums sm:text-lg">
                        {formatIDR(simulation.totalInvested)}
                    </p>
                </div>
            </div>

            <div className="space-y-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-relaxed text-emerald-950">
                <p>
                    <span className="font-semibold">Intinya untuk Anda:</span> Bertahan dan terus menyetor saat krisis{' '}
                    <strong>{selectedCrisis.crisis_name}</strong> menghasilkan selisih{' '}
                    <strong>{formatIDR(simulation.recoveryAdvantage)}</strong> lebih baik dibanding panik menjual rugi.
                </p>
                <p className="text-emerald-900">{selectedCrisis.lesson_learned}</p>
            </div>
        </div>
    );
}
