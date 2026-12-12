import { useMemo, useState } from 'react';
import { detectInvestmentRedFlag } from '../financial-engine';
import type { OfferPeriod } from '../financial-engine';

interface RedFlagDetectorCardProps {
    fixedBenchmarkPct?: number;
}

export default function RedFlagDetectorCard({ fixedBenchmarkPct = 6.4 }: RedFlagDetectorCardProps) {
    const [returnPct, setReturnPct] = useState<number>(5);
    const [period, setPeriod] = useState<OfferPeriod>('monthly');
    const [isGuaranteed, setIsGuaranteed] = useState<boolean>(true);

    const result = useMemo(
        () =>
            detectInvestmentRedFlag({
                returnPct,
                period,
                isGuaranteed,
            }),
        [returnPct, period, isGuaranteed],
    );

    const isDanger = result.riskLevel === 'DANGER_PONZI' || result.riskLevel === 'HIGH_ANOMALY';
    const isCaution = result.riskLevel === 'MODERATE_CAUTION';

    const boxClass = isDanger
        ? 'border-red-200 bg-red-50 text-red-900'
        : isCaution
          ? 'border-amber-200 bg-amber-50 text-amber-900'
          : 'border-emerald-200 bg-emerald-50 text-emerald-900';

    return (
        <div className="flex flex-col justify-between space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h3 className="text-base font-bold text-gray-900">Cek Tawaran Investasi Mencurigakan</h3>
                        <p className="mt-0.5 text-xs text-gray-600">
                            Ada yang menawarkan titip dana atau investasi dengan janji untung besar? Cek kewajarannya di sini.
                        </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                        Cek Risiko
                    </span>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            setReturnPct(5);
                            setPeriod('monthly');
                            setIsGuaranteed(true);
                        }}
                        className="rounded border border-gray-300 bg-gray-50 px-2.5 py-1 text-xs text-gray-700 hover:bg-gray-100"
                    >
                        Contoh: 5%/bln Pasti Untung
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setReturnPct(fixedBenchmarkPct);
                            setPeriod('yearly');
                            setIsGuaranteed(false);
                        }}
                        className="rounded border border-gray-300 bg-gray-50 px-2.5 py-1 text-xs text-gray-700 hover:bg-gray-100"
                    >
                        Contoh: SBN {fixedBenchmarkPct.toFixed(1).replace('.', ',')}%/thn
                    </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                        <label htmlFor="redflag-pct" className="block text-xs font-medium text-gray-700">
                            Janji Keuntungan (%)
                        </label>
                        <input
                            id="redflag-pct"
                            type="number"
                            min={0}
                            max={500}
                            step={0.5}
                            value={returnPct}
                            onChange={(e) => setReturnPct(Math.max(0, Number(e.target.value) || 0))}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 tabular-nums focus:border-emerald-600 focus:outline-none"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label htmlFor="redflag-period" className="block text-xs font-medium text-gray-700">
                            Diberikan Setiap
                        </label>
                        <select
                            id="redflag-period"
                            value={period}
                            onChange={(e) => setPeriod(e.target.value as OfferPeriod)}
                            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                        >
                            <option value="daily">Hari</option>
                            <option value="weekly">Minggu</option>
                            <option value="monthly">Bulan</option>
                            <option value="yearly">Tahun</option>
                        </select>
                    </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 rounded-md border border-gray-200 px-3.5 py-2.5 text-xs text-gray-700 hover:bg-gray-50">
                    <input
                        type="checkbox"
                        checked={isGuaranteed}
                        onChange={(e) => setIsGuaranteed(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 accent-emerald-600"
                    />
                    <span>Mengaku pasti untung / dijamin tidak mungkin rugi</span>
                </label>
            </div>

            <div className={`space-y-1.5 rounded-md border p-4 ${boxClass}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold">{result.badgeLabel}</span>
                    <span className="text-xs font-medium tabular-nums">
                        Setara {result.equivalentMonthlyPct}%/bln ({result.equivalentAnnualPct}%/thn)
                    </span>
                </div>
                <p className="text-xs leading-relaxed opacity-90">{result.explanation}</p>
            </div>
        </div>
    );
}
