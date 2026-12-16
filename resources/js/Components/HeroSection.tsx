import type { AssetClass, SimulatorTab } from '../types';

const SUBTITLE_MAP: Record<string, string> = {
    RDPU: 'Risiko rendah & likuid • Dana Darurat',
    SBN: 'Dijamin negara RI • Seri ORI & SBR',
    GOLD: 'Risiko sedang • Pelindung inflasi',
    INDEX_STOCK: 'Jangka panjang • CAGR IHSG & IDX30',
};

interface HeroSectionProps {
    assetClasses: AssetClass[];
    onSelectTab: (tab: SimulatorTab) => void;
}

export default function HeroSection({ assetClasses, onSelectTab }: HeroSectionProps) {
    function jumpToTab(tab: SimulatorTab) {
        onSelectTab(tab);
        setTimeout(() => {
            document.getElementById('simulator-workspace')?.scrollIntoView({ behavior: 'smooth' });
        }, 0);
    }

    return (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="grid lg:grid-cols-12">
                <div className="flex flex-col justify-between gap-6 border-b border-slate-200 p-7 sm:p-10 lg:col-span-6 lg:border-r lg:border-b-0">
                    <div className="space-y-5">
                        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            <span>Data Historis 20 Tahun &bull; Kepatuhan OJK</span>
                        </div>

                        <h1 className="text-3xl leading-[1.12] font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Investasi terukur untuk masa depan Anda.
                        </h1>

                        <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                            SadarAset membantu membagi pos uang sesuai usia dan tanggungan keluarga, memproyeksikan hasil tabungan bebas inflasi, serta menyaring jebakan FOMO.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <button
                                type="button"
                                onClick={() => jumpToTab('profiler')}
                                className="rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700"
                            >
                                Mulai Bagi Pos Uang
                            </button>
                            <button
                                type="button"
                                onClick={() => jumpToTab('antifomo')}
                                className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
                            >
                                Cek Aman vs Jebakan
                            </button>
                        </div>
                    </div>

                    <p className="text-xs text-slate-400">
                        Simulasi edukasi independen tanpa ketergantungan API eksternal.
                    </p>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:col-span-6">
                    {assetClasses.slice(0, 4).map((asset, index) => {
                        const subtitle = SUBTITLE_MAP[asset.code] ?? asset.description;
                        const shortName =
                            asset.code === 'INDEX_STOCK'
                                ? 'Saham Indeks / Blue Chip'
                                : asset.code === 'GOLD'
                                  ? 'Emas Batangan Logam Mulia'
                                  : asset.code === 'SBN'
                                    ? 'Surat Berharga Negara (SBN)'
                                    : 'Reksa Dana Pasar Uang';

                        const cellBorderClass = [
                            index % 2 === 0 ? 'sm:border-r sm:border-slate-200' : '',
                            index < 2 ? 'sm:border-b sm:border-slate-200' : '',
                        ]
                            .filter(Boolean)
                            .join(' ');

                        return (
                            <div
                                key={asset.id}
                                className={`flex flex-col justify-center gap-1.5 p-6 sm:p-7 ${cellBorderClass}`}
                            >
                                <p className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                                    {Number(asset.historical_return_min).toFixed(1)}–
                                    {Number(asset.historical_return_max).toFixed(1)}%
                                </p>
                                <p className="text-xs font-semibold text-slate-800">{shortName}</p>
                                <p className="text-xs text-slate-500">{subtitle}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
