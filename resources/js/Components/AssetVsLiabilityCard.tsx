import { useMemo, useState } from 'react';
import { formatIDR, simulateAssetVsLiability } from '../financial-engine';
import CurrencyInput from './CurrencyInput';

interface AssetVsLiabilityCardProps {
    equityBenchmarkPct?: number;
}

export default function AssetVsLiabilityCard({ equityBenchmarkPct = 11.5 }: AssetVsLiabilityCardProps) {
    const [initialCost, setInitialCost] = useState<number>(20000000);
    const [depreciationPct, setDepreciationPct] = useState<number>(20);

    const result = useMemo(
        () =>
            simulateAssetVsLiability({
                initialCost,
                depreciationPct,
                assetReturnPct: equityBenchmarkPct,
                years: 5,
            }),
        [initialCost, depreciationPct, equityBenchmarkPct],
    );

    const liabilityBarWidth =
        result.finalAssetValue > 0
            ? Math.max(5, Math.round((result.finalLiabilityValue / result.finalAssetValue) * 100))
            : 0;

    return (
        <div className="flex flex-col justify-between space-y-5 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h3 className="text-base font-bold text-gray-900">Beli Barang Konsumtif vs Investasikan</h3>
                        <p className="mt-0.5 text-xs text-gray-600">
                            Bandingkan dalam 5 tahun: membeli barang yang nilainya menyusut vs mengalihkan uangnya ke aset produktif ({equityBenchmarkPct}%/thn).
                        </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                        5 Tahun
                    </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <CurrencyInput
                        id="antifomo-cost"
                        label="Harga Barang / Dana Awal"
                        value={initialCost}
                        min={100000}
                        step={1000000}
                        onChange={setInitialCost}
                    />
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                            <label htmlFor="antifomo-depreciation" className="block text-xs font-medium text-gray-700">
                                Penurunan Nilai / Thn
                            </label>
                            <span className="text-xs font-semibold text-gray-900 tabular-nums">
                                {depreciationPct}% / thn
                            </span>
                        </div>
                        <input
                            id="antifomo-depreciation"
                            type="number"
                            min={0}
                            max={80}
                            step={5}
                            value={depreciationPct}
                            onChange={(e) => setDepreciationPct(Math.min(80, Math.max(0, Number(e.target.value) || 0)))}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 tabular-nums focus:border-emerald-600 focus:outline-none"
                        />
                    </div>
                </div>

                <div className="space-y-3 pt-1">
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="font-medium text-emerald-700">Jika Diinvestasikan (Tahun ke-5)</span>
                            <span className="font-bold text-gray-900 tabular-nums">
                                {formatIDR(result.finalAssetValue)}
                            </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                            <div className="h-full w-full rounded-full bg-emerald-600 transition-all duration-300" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="font-medium text-red-700">Jika Dibelikan Barang Konsumtif (Tahun ke-5)</span>
                            <span className="font-bold text-gray-900 tabular-nums">
                                {formatIDR(result.finalLiabilityValue)}
                            </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                            <div
                                className="h-full rounded-full bg-red-500 transition-all duration-300"
                                style={{ width: `${liabilityBarWidth}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-xs leading-relaxed text-gray-700">
                <span className="font-semibold text-gray-900">Intinya untuk Anda:</span> Menunda pembelian konsumtif
                senilai <strong>{formatIDR(initialCost)}</strong> menciptakan selisih kekayaan sebesar{' '}
                <strong className="text-emerald-700">{formatIDR(result.wealthGap)}</strong> dalam 5 tahun.
            </div>
        </div>
    );
}
