import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import type { ChartDataset } from 'chart.js';
import { destroyChartForCanvas, renderChartSafely } from '../financial-engine';

interface LineChartProps {
    labels: string[];
    datasets: ChartDataset<'line', number[]>[];
    heightClass?: string;
}

export default function LineChart({ labels, datasets, heightClass = 'h-64' }: LineChartProps) {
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
                datasets,
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
            },
        });

        return () => {
            destroyChartForCanvas(canvas);
        };
    }, [labels, datasets]);

    return (
        <div className={`relative w-full ${heightClass}`}>
            <canvas ref={canvasRef} />
        </div>
    );
}
