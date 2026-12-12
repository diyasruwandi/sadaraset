import { useMemo, useState } from 'react';
import { calculateMarginOfSafety, formatIDR } from '../financial-engine';
import type { ValuationCase } from '../types';
import CurrencyInput from './CurrencyInput';

const METRIC_LABELS: Record<string, string> = {
    per: 'Harga vs Laba',
    pbv: 'Harga vs Aset',
    dividend_yield: 'Bagi Hasil Dividen',
    operating_cashflow: 'Uang Kas Usaha',
    status: 'Kondisi Perdagangan',
};

interface GrahamValuationLabProps {
    valuationCases: ValuationCase[];
}

function deriveCaseInputs(item?: ValuationCase): {
    fairValue: number;
    buyPrice: number;
    downsideFloorPrice: number;
    symbol: string | null;
} {
    if (!item) {
        return {
            fairValue: 4500,
            buyPrice: 3150,
            downsideFloorPrice: 2520,
            symbol: null,
        };
    }

    const fairValue = Number(item.fair_value_estimate) || 0;
    const buyPrice = Number(item.market_price_peak) || 0;
    const downsideFloorPrice = item.case_type === 'FCA_TRAP' ? 10 : Math.round(buyPrice * 0.8);

    return {
        fairValue,
        buyPrice,
        downsideFloorPrice,
        symbol: item.emiten_symbol,
    };
}

export default function GrahamValuationLab({ valuationCases }: GrahamValuationLabProps) {
    const defaultCase =
        valuationCases.find((item) => item.case_type === 'VALUE_COMPOUNDER') ?? valuationCases[0];
    const initial = deriveCaseInputs(defaultCase);

    const [fairValue, setFairValue] = useState<number>(initial.fairValue);
    const [buyPrice, setBuyPrice] = useState<number>(initial.buyPrice);
    const [downsideFloorPrice, setDownsideFloorPrice] = useState<number>(initial.downsideFloorPrice);
    const [activeCaseSymbol, setActiveCaseSymbol] = useState<string | null>(initial.symbol);

    const result = useMemo(
        () =>
            calculateMarginOfSafety({
                fairValue,
                buyPrice,
                downsideFloorPrice,
            }),
        [fairValue, buyPrice, downsideFloorPrice],
    );

    const statusColorClass =
        result.status === 'SAFE_MOS'
            ? 'text-emerald-700'
            : result.status === 'THIN_MOS'
              ? 'text-amber-700'
              : 'text-red-700';

    function handleLoadCase(item: ValuationCase) {
        const next = deriveCaseInputs(item);
        setFairValue(next.fairValue);
        setBuyPrice(next.buyPrice);
        setDownsideFloorPrice(next.downsideFloorPrice);
        setActiveCaseSymbol(next.symbol);
    }

    return (
        <div className="space-y-6 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-gray-900">
                        Cek Harga Saham: Lagi Diskon atau Sudah Kemahalan?
                    </h3>
                    <p className="mt-1 text-xs text-gray-600">
                        Prinsip Benjamin Graham: jangan beli barang bernilai Rp100 di harga Rp500. Cari diskon pelindung minimal 30% (<em>Margin of Safety</em>).
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                        Rumus:{' '}
                        <code className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-800">
                            Margin of Safety (%) = ((Nilai Wajar - Harga Beli) / Nilai Wajar) * 100%
                        </code>
                    </p>
                </div>
                <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                    Simulasi Valuasi
                </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                    <CurrencyInput
                        id="mos-fair-value"
                        label="Perkiraan Harga Wajar / Nilai Asli Usaha"
                        value={fairValue}
                        min={1}
                        step={50}
                        onChange={(val) => {
                            setFairValue(val);
                            setActiveCaseSymbol(null);
                        }}
                    />

                    <CurrencyInput
                        id="mos-buy-price"
                        label="Harga Saham yang Ditawarkan Saat Ini"
                        value={buyPrice}
                        min={1}
                        step={50}
                        onChange={(val) => {
                            setBuyPrice(val);
                            setActiveCaseSymbol(null);
                        }}
                    />

                    <CurrencyInput
                        id="mos-floor-price"
                        label="Perkiraan Batas Penurunan Terburuk"
                        value={downsideFloorPrice}
                        min={1}
                        step={50}
                        onChange={(val) => {
                            setDownsideFloorPrice(val);
                            setActiveCaseSymbol(null);
                        }}
                    />

                    <div className="space-y-3 rounded-md border border-gray-200 bg-gray-50 p-4">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs text-gray-600">Batas Aman Diskon (MoS)</span>
                            <span className={`text-xl font-bold tabular-nums ${statusColorClass}`}>
                                {result.marginOfSafetyPct}%
                            </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600">Potensi Untung dibanding Risiko Turun</span>
                            <span className="font-semibold text-gray-900 tabular-nums">
                                {result.rewardToRiskRatio !== null && result.rewardToRiskRatio > 0
                                    ? `${result.rewardToRiskRatio}x lipat`
                                    : 'Tidak sepadan'}
                            </span>
                        </div>
                        <p className="border-t border-gray-200 pt-2.5 text-xs font-medium leading-relaxed text-gray-800">
                            {result.statusLabel}
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                    {valuationCases.map((item) => {
                        const isTrap = item.case_type === 'FCA_TRAP';
                        const isSelected = activeCaseSymbol === item.emiten_symbol;

                        return (
                            <div
                                key={item.id}
                                className={`flex flex-col justify-between rounded-lg border p-4 transition ${
                                    isTrap
                                        ? 'border-red-200 bg-red-50/50'
                                        : 'border-emerald-200 bg-emerald-50/50'
                                } ${isSelected ? 'ring-2 ring-emerald-600' : ''}`}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs font-semibold text-gray-800">
                                            {isTrap ? 'Contoh Saham Gorengan' : 'Contoh Perusahaan Sehat'} (
                                            {item.emiten_symbol})
                                        </span>
                                        <span
                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                                isTrap
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-emerald-100 text-emerald-800'
                                            }`}
                                        >
                                            {isTrap ? 'Jebakan Papan FCA' : 'Sehat & Murah'}
                                        </span>
                                    </div>

                                    <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                                    <p className="text-xs leading-relaxed text-gray-600">{item.description}</p>

                                    <div className="grid grid-cols-2 gap-2 rounded-md border border-gray-200 bg-white p-2.5 text-[11px]">
                                        <div>
                                            <span className="text-gray-400">Nilai Wajar</span>
                                            <p className="font-semibold text-gray-900 tabular-nums">
                                                {formatIDR(Number(item.fair_value_estimate))}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="text-gray-400">Harga Pasar</span>
                                            <p className="font-semibold text-gray-900 tabular-nums">
                                                {formatIDR(Number(item.market_price_peak))}
                                            </p>
                                        </div>
                                        {Object.entries(item.financial_outcome_metrics ?? {}).map(([key, val]) => (
                                            <div key={key}>
                                                <span className="text-gray-400">
                                                    {METRIC_LABELS[key] ?? key.replace(/_/g, ' ')}
                                                </span>
                                                <p className="font-medium text-gray-800">{val}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleLoadCase(item)}
                                    className="mt-4 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-800 hover:bg-gray-50"
                                >
                                    {isSelected
                                        ? 'Sedang Diuji di Kalkulator'
                                        : 'Masukkan Angka Ini ke Kalkulator'}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
