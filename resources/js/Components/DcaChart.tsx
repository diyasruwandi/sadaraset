import { useMemo } from 'react';
import type { ChartDataset } from 'chart.js';
import LineChart from './LineChart';

interface DcaChartProps {
    labels: string[];
    principalSeries: number[];
    nominalSeries: number[];
    realSeries: number[];
}

export default function DcaChart({ labels, principalSeries, nominalSeries, realSeries }: DcaChartProps) {
    const datasets = useMemo<ChartDataset<'line', number[]>[]>(
        () => [
            {
                label: 'Uang yang Anda Setor',
                data: principalSeries,
                borderColor: '#6b7280',
                borderDash: [5, 5],
                tension: 0.25,
            },
            {
                label: 'Hasil Berkembang (Nominal)',
                data: nominalSeries,
                borderColor: '#059669',
                backgroundColor: 'rgba(5, 150, 105, 0.12)',
                fill: true,
                tension: 0.25,
            },
            {
                label: 'Nilai Beli Sebenarnya (Setelah Inflasi)',
                data: realSeries,
                borderColor: '#d97706',
                tension: 0.25,
            },
        ],
        [principalSeries, nominalSeries, realSeries],
    );

    return <LineChart labels={labels} datasets={datasets} />;
}
