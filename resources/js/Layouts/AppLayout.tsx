import { Link, router, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import type { SharedPageProps } from '../types';

export default function AppLayout({ children }: PropsWithChildren) {
    const { url, props } = usePage<SharedPageProps>();
    const user = props.auth?.user ?? null;
    const flash = props.flash ?? {};

    const isHome = url === '/' || url.startsWith('/?');
    const isLiteracy = url.startsWith('/literasi');
    const isInvestorSpace = url.startsWith('/ruang-investor');

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="no-print border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
                    <div className="flex items-center gap-6">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900"
                        >
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                            <span>SadarAset</span>
                        </Link>

                        <nav className="flex items-center gap-1.5 text-xs font-medium">
                            <Link
                                href="/"
                                className={`rounded-md px-3 py-1.5 transition ${
                                    isHome
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                            >
                                Simulasi
                            </Link>
                            <Link
                                href="/literasi"
                                className={`rounded-md px-3 py-1.5 transition ${
                                    isLiteracy
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                            >
                                Literasi &amp; Kuis
                            </Link>
                            <Link
                                href="/ruang-investor"
                                className={`rounded-md px-3 py-1.5 transition ${
                                    isInvestorSpace
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                            >
                                Ruang Investor
                            </Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                        {user ? (
                            <>
                                <span className="hidden text-slate-600 sm:inline">
                                    Halo, <strong className="text-slate-900">{user.name}</strong>
                                </span>
                                <button
                                    type="button"
                                    onClick={() => router.post('/logout')}
                                    className="rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
                                >
                                    Keluar
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-md px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-md bg-emerald-600 px-3 py-1.5 font-medium text-white hover:bg-emerald-700"
                                >
                                    Daftar
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                {flash.success && (
                    <div className="no-print mb-6 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
                        {flash.success}
                    </div>
                )}

                {flash.error && (
                    <div className="no-print mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-900">
                        {flash.error}
                    </div>
                )}

                {children}
            </main>

            <footer className="no-print mt-12 border-t border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <span>SadarAset — Simulasi Alokasi &amp; Perencanaan Keuangan</span>
                    <span>Data historis 20 tahun &bull; Non-Solicitation OJK/POJK</span>
                </div>
            </footer>
        </div>
    );
}
