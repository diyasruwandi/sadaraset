import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';

export default function AppLayout({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <header className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                    <Link href="/" className="text-lg font-bold text-gray-900">
                        SadarAset
                    </Link>
                    <span className="text-xs text-gray-500">Simulasi Keuangan (Modul A &amp; B)</span>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>

            <footer className="mt-12 border-t border-gray-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <span>SadarAset — Simulasi Alokasi &amp; Perencanaan Keuangan</span>
                    <span>Data historis 20 tahun &bull; Non-Solicitation OJK/POJK</span>
                </div>
            </footer>
        </div>
    );
}
