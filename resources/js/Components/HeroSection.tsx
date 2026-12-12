import type { AssetClass, SimulatorTab, VolatilityLevel } from '../types';

const RISK_MAP: Record<VolatilityLevel, { label: string; className: string }> = {
    LOW: { label: 'Risiko Rendah', className: 'bg-emerald-100 text-emerald-800' },
    MODERATE: { label: 'Risiko Sedang', className: 'bg-amber-100 text-amber-800' },
    HIGH: { label: 'Naik-Turun Tinggi', className: 'bg-gray-100 text-gray-700' },
};

const SUMMARY_MAP: Record<string, string> = {
    RDPU: 'Cocok untuk dana darurat. Aman dan bisa dicairkan cepat kapan saja.',
    SBN: 'Surat utang resmi negara. Bunga rutin dan dijamin pemerintah RI.',
    GOLD: 'Cocok untuk menjaga nilai uang dari kenaikan harga barang (inflasi).',
    INDEX_STOCK: 'Cocok untuk tujuan 5–30 tahun. Hasil tinggi tapi nilainya bisa naik-turun.',
};

interface HeroSectionProps {
    assetClasses: AssetClass[];
    onSelectTab: (tab: SimulatorTab, shouldScroll?: boolean) => void;
}

export default function HeroSection({ assetClasses, onSelectTab }: HeroSectionProps) {
    return (
        <section className="space-y-8 border-b border-gray-200 pb-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-7">
                    <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
                        Fokus Alur Inti: Modul A &amp; Modul B
                    </span>

                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Bagi Pos Uang dengan Aman, Lalu Hitung Hasil Nabung Rutin Anda.
                    </h1>

                    <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                        Pelajari dua fondasi utama perencanaan keuangan di SadarAset: membagi porsi uang sesuai usia serta tanggungan keluarga (Modul A), lalu memproyeksikan hasil tabungan rutin setelah memperhitungkan inflasi (Modul B).
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                            type="button"
                            onClick={() => onSelectTab('profiler', true)}
                            className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
                        >
                            Langkah 1: Bagi Pos Uang (Modul A)
                        </button>
                        <button
                            type="button"
                            onClick={() => onSelectTab('compounding', true)}
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Langkah 2: Hitung Hasil Nabung (Modul B)
                        </button>
                    </div>
                </div>

                <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:col-span-5">
                    <h2 className="text-sm font-semibold text-gray-900">Alur Kerja Modul A &rarr; Modul B</h2>
                    <ol className="space-y-2.5 text-xs text-gray-600">
                        <li className="rounded-md bg-gray-50 p-3">
                            <p className="font-semibold text-gray-900">1. Kalibrasi Kondisi Hidup (Modul A)</p>
                            <p className="mt-0.5">
                                Usia, dana bulanan, dan tanggungan menentukan rasio Dana Darurat, SBN, dan Saham Indeks.
                            </p>
                        </li>
                        <li className="rounded-md bg-gray-50 p-3">
                            <p className="font-semibold text-gray-900">2. Simulasi Compounding &amp; Target (Modul B)</p>
                            <p className="mt-0.5">
                                Hasil dari Modul A otomatis dikirim ke Kalkulator Nabung Rutin, Target Dana Impian, dan Dampak Jajan Harian.
                            </p>
                        </li>
                    </ol>
                </div>
            </div>

            <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-gray-800">
                        Acuan 4 Pilihan Instrumen dari Database (Rata-rata 20 Tahun di Indonesia)
                    </h2>
                    <span className="text-xs text-gray-500">Sumber: Data historis BI, Kemenkeu, Antam &amp; BEI</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {assetClasses.map((asset) => {
                        const risk = RISK_MAP[asset.volatility_level] ?? RISK_MAP.HIGH;
                        const summary = SUMMARY_MAP[asset.code] ?? asset.description;

                        return (
                            <div key={asset.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-gray-500">
                                        {asset.code === 'INDEX_STOCK' ? 'SAHAM INDEKS' : asset.code}
                                    </span>
                                    <span
                                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${risk.className}`}
                                    >
                                        {risk.label}
                                    </span>
                                </div>
                                <p className="mt-2 text-sm font-semibold text-gray-900">{asset.name}</p>
                                <p className="mt-1 text-lg font-bold text-gray-900 tabular-nums">
                                    {Number(asset.historical_return_min).toFixed(1)}% –{' '}
                                    {Number(asset.historical_return_max).toFixed(1)}%{' '}
                                    <span className="text-xs font-normal text-gray-500">per tahun</span>
                                </p>
                                <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{summary}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
