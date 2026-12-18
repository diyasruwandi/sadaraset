import { Head, Link, usePage } from '@inertiajs/react';
import { ENGINE_CONSTANTS, formatIDR } from '../financial-engine';
import PojkDisclaimer from '../Components/PojkDisclaimer';
import type { DisciplineLog, FinancialBlueprint, SharedPageProps } from '../types';

interface BlueprintPrintProps {
    blueprint: FinancialBlueprint;
    recentLogs: DisciplineLog[];
}

export default function BlueprintPrint({ blueprint, recentLogs }: BlueprintPrintProps) {
    const { props } = usePage<SharedPageProps>();
    const investorName = props.auth?.user?.name ?? 'Investor SadarAset';

    const monthlyBudget = Number(blueprint.monthly_budget) || 0;
    const cashPct = Number(blueprint.allocation_cash_pct) || 0;
    const fixedPct = Number(blueprint.allocation_fixed_pct) || 0;
    const equityPct = Number(blueprint.allocation_equity_pct) || 0;

    const burdenLabel =
        ENGINE_CONSTANTS.BURDEN_LABELS[blueprint.burden_category as 0 | 1 | 2] ??
        'Lajang Tanpa Tanggungan';

    return (
        <div className="min-h-screen bg-slate-100 py-8 print:bg-white print:py-0">
            <Head title={`Cetak Blueprint #${blueprint.id}`} />

            <div className="no-print mx-auto mb-4 flex max-w-3xl items-center justify-between px-4">
                <Link
                    href="/ruang-investor"
                    className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                    &larr; Kembali ke Ruang Investor
                </Link>
                <button
                    type="button"
                    onClick={() => window.print()}
                    className="rounded-md bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-700"
                >
                    Cetak / Simpan PDF (A4)
                </button>
            </div>

            {/* 1-Page A4 Sheet */}
            <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-slate-200 bg-white p-8 shadow-sm print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
                <header className="flex items-start justify-between border-b border-slate-200 pb-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                            SadarAset &bull; Blueprint Peta Finansial 1-Halaman
                        </p>
                        <h1 className="mt-1 text-2xl font-bold text-slate-900">{investorName}</h1>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Dokumen Rencana #{blueprint.id} &bull; Dicetak pada{' '}
                            {new Date().toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </p>
                    </div>
                    <div className="text-right">
                        <span
                            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                blueprint.behavioral_contract_signed
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                            }`}
                        >
                            {blueprint.behavioral_contract_signed
                                ? 'Kontrak Disiplin Ditandatangani'
                                : 'Kontrak Belum Ditandatangani'}
                        </span>
                    </div>
                </header>

                <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                        <p className="text-[11px] text-slate-500">Usia &amp; Kondisi</p>
                        <p className="mt-0.5 text-sm font-bold text-slate-900">{blueprint.profile_age} tahun</p>
                        <p className="text-[11px] text-slate-600">{burdenLabel}</p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                        <p className="text-[11px] text-slate-500">Setoran Bulanan</p>
                        <p className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums">
                            {formatIDR(monthlyBudget)}
                        </p>
                        <p className="text-[11px] text-slate-600">Disisihkan rutin</p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                        <p className="text-[11px] text-slate-500">Target Dana</p>
                        <p className="mt-0.5 text-sm font-bold text-emerald-700 tabular-nums">
                            {formatIDR(Number(blueprint.target_future_value))}
                        </p>
                        <p className="text-[11px] text-slate-600">Tujuan jangka panjang</p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                        <p className="text-[11px] text-slate-500">Horison Waktu</p>
                        <p className="mt-0.5 text-sm font-bold text-slate-900">
                            {blueprint.target_horizon_years} tahun
                        </p>
                        <p className="text-[11px] text-slate-600">
                            Target usia {blueprint.profile_age + blueprint.target_horizon_years} th
                        </p>
                    </div>
                </section>

                <section className="space-y-3">
                    <h2 className="text-sm font-bold text-slate-900">Pembagian Pos Aset Terkalibrasi</h2>
                    <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="bg-sky-500" style={{ width: `${cashPct}%` }} />
                        <div className="bg-amber-500" style={{ width: `${fixedPct}%` }} />
                        <div className="bg-emerald-600" style={{ width: `${equityPct}%` }} />
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-xs">
                        <div className="rounded border border-slate-200 p-3">
                            <p className="font-semibold text-slate-800">Pasar Uang (RDPU)</p>
                            <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">{cashPct}%</p>
                            <p className="text-slate-600 tabular-nums">
                                {formatIDR((monthlyBudget * cashPct) / 100)} / bln
                            </p>
                        </div>
                        <div className="rounded border border-slate-200 p-3">
                            <p className="font-semibold text-slate-800">Pendapatan Tetap (SBN)</p>
                            <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">{fixedPct}%</p>
                            <p className="text-slate-600 tabular-nums">
                                {formatIDR((monthlyBudget * fixedPct) / 100)} / bln
                            </p>
                        </div>
                        <div className="rounded border border-slate-200 p-3">
                            <p className="font-semibold text-slate-800">Ekuitas / Indeks</p>
                            <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">{equityPct}%</p>
                            <p className="text-slate-600 tabular-nums">
                                {formatIDR((monthlyBudget * equityPct) / 100)} / bln
                            </p>
                        </div>
                    </div>
                </section>

                <section className="rounded-md border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
                    <h2 className="font-bold text-slate-900">Komitmen Diri (Behavioral Self-Contract)</h2>
                    <p className="mt-1">
                        &ldquo;Saya, <strong>{investorName}</strong>, berkomitmen menjalankan alokasi di atas secara
                        disiplin setiap bulan, tidak mengejar saham gorengan karena FOMO, dan tidak panik menjual
                        saat pasar modal mengalami koreksi atau krisis.&rdquo;
                    </p>
                    <p className="mt-2 font-semibold text-emerald-800">
                        Status:{' '}
                        {blueprint.behavioral_contract_signed
                            ? 'Sah — Telah disetujui secara digital'
                            : 'Menunggu persetujuan di Ruang Investor'}
                    </p>
                </section>

                {recentLogs.length > 0 && (
                    <section className="space-y-2">
                        <h2 className="text-sm font-bold text-slate-900">Catatan Disiplin Terbaru</h2>
                        <table className="w-full border-collapse text-left text-xs">
                            <thead>
                                <tr className="border-b border-slate-200 text-slate-500">
                                    <th className="py-1.5">Tanggal</th>
                                    <th className="py-1.5">Instrumen</th>
                                    <th className="py-1.5">Nominal</th>
                                    <th className="py-1.5">Emosi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentLogs.map((log) => (
                                    <tr key={log.id} className="border-b border-slate-100">
                                        <td className="py-1.5 tabular-nums">{log.log_date.slice(0, 10)}</td>
                                        <td className="py-1.5 font-medium">{log.target_asset_class}</td>
                                        <td className="py-1.5 tabular-nums">
                                            {formatIDR(Number(log.nominal_invested))}
                                        </td>
                                        <td className="py-1.5">{log.emotional_state}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                )}

                <PojkDisclaimer />
            </article>
        </div>
    );
}
