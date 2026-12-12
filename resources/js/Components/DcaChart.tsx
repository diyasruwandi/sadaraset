import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { destroyChartForCanvas, renderChartSafely } from '../financial-engine';

interface DcaChartProps {
    labels: string[];
    principalSeries: number[];
    nominalSeries: number[];
    realSeries: number[];
}

export default function DcaChart({ labels, principalSeries, nominalSeries, realSeries }: DcaChartProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) {
            return undefined;
        }

        renderChartSafely(canvas, Chart, {
            type: 'line',
            data: {
                labels,
                datasets: [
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
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
            },
        });

        return () => {
            destroyChartForCanvas(canvas);
        };
    }, [labels, principalSeries, nominalSeries, realSeries]);

    return (
        <div className="relative h-64 w-full">
            <canvas ref={canvasRef} />
        </div>
    );
}
