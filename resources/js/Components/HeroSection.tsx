import { useState } from 'react';
import type { AssetClass, VolatilityLevel } from '../types';

const RISK_LABEL: Record<VolatilityLevel, { label: string; className: string }> = {
    LOW: { label: 'Risiko Rendah', className: 'bg-emerald-100 text-emerald-800' },
    MODERATE: { label: 'Risiko Sedang', className: 'bg-amber-100 text-amber-800' },
    HIGH: { label: 'Naik-Turun Tinggi', className: 'bg-gray-100 text-gray-700' },
};

const SUMMARY_MAP: Record<string, string> = {
    RDPU: 'Cocok untuk dana darurat. Aman dan bisa dicairkan cepat kapan saja.',
    SBN: 'Surat utang resmi negara. Bunga rutin dan dijamin pemerintah RI.',
    GOLD: 'Pelindung nilai jangka panjang terhadap kenaikan harga barang (inflasi).',
    INDEX_STOCK: 'Cocok untuk tujuan 5–30 tahun. Hasil tinggi tapi nilainya naik-turun.',
};

interface HeroSectionProps {
    assetClasses: AssetClass[];
}

export default function HeroSection({ assetClasses }: HeroSectionProps) {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <section className="space-y-4 border-b border-gray-200 pb-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl space-y-1.5">
                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Atur Pos Uang &amp; Simulasi Tabungan Jangka Panjang
                    </h1>
                    <p className="text-sm text-gray-600">
                        Sesuaikan pembagian tabungan berdasarkan usia dan tanggungan keluarga, lalu lihat proyeksi nilainya setelah dipotong inflasi.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowDetails((prev) => !prev)}
                    className="self-start rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 sm:self-auto"
                >
                    {showDetails ? 'Tutup Detail Instrumen' : 'Lihat Penjelasan 4 Instrumen'}
                </button>
            </div>

            {/* Compact 4-instrument benchmark strip from database */}
            <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                {assetClasses.map((asset) => {
                    const risk = RISK_LABEL[asset.volatility_level] ?? RISK_LABEL.HIGH;
                    const summary = SUMMARY_MAP[asset.code] ?? asset.description;

                    return (
                        <div key={asset.id} className="rounded-lg border border-gray-200 bg-white px-3.5 py-2.5">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-gray-700">
                                    {asset.code === 'INDEX_STOCK' ? 'Saham Indeks' : asset.code}
                                </span>
                                <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${risk.className}`}>
                                    {risk.label}
                                </span>
                            </div>
                            <p className="mt-1 text-sm font-bold text-gray-900 tabular-nums">
                                {Number(asset.historical_return_min).toFixed(1)}% –{' '}
                                {Number(asset.historical_return_max).toFixed(1)}%{' '}
                                <span className="text-xs font-normal text-gray-500">/ thn</span>
                            </p>
                            {showDetails && (
                                <p className="mt-1.5 border-t border-gray-100 pt-1.5 text-xs leading-relaxed text-gray-600">
                                    {summary}
                                </p>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
