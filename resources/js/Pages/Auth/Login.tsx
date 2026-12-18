import type { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/login');
    }

    return (
        <AppLayout>
            <Head title="Masuk ke Ruang Investor" />

            <div className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="space-y-1">
                    <h1 className="text-xl font-bold text-slate-900">Masuk ke SadarAset</h1>
                    <p className="text-xs text-slate-600">
                        Simpan rencana keuangan, tanda tangani komitmen disiplin, dan catat kebiasaan menabung bulanan Anda.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="space-y-1.5">
                        <label htmlFor="login-email" className="block text-xs font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            id="login-email"
                            type="email"
                            autoComplete="email"
                            required
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                        />
                        {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="login-password" className="block text-xs font-medium text-slate-700">
                            Kata Sandi
                        </label>
                        <input
                            id="login-password"
                            type="password"
                            autoComplete="current-password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                        />
                        {errors.password && <p className="text-xs text-red-600">{errors.password}</p>}
                    </div>

                    <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
                        />
                        <span>Ingat saya di perangkat ini</span>
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                        {processing ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>

                <p className="mt-5 text-center text-xs text-slate-600">
                    Belum punya akun?{' '}
                    <Link href="/register" className="font-semibold text-emerald-700 hover:underline">
                        Daftar gratis sekarang
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
