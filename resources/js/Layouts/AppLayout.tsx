import { Link, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';

export default function AppLayout({ children }: PropsWithChildren) {
    const { url } = usePage();
    const isHome = url === '/' || url.startsWith('/?');
    const isLiteracy = url.startsWith('/literasi');

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
                    <Link href="/" className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                        <span>SadarAset</span>
                    </Link>

                    <nav className="flex items-center gap-2 text-xs font-medium">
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
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>

            <footer className="mt-12 border-t border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <span>SadarAset — Simulasi Alokasi &amp; Perencanaan Keuangan</span>
                    <span>Data historis 20 tahun &bull; Non-Solicitation OJK/POJK</span>
                </div>
            </footer>
        </div>
    );
}
