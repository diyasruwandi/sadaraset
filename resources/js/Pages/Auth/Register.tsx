import type { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/register');
    }

    return (
        <AppLayout>
            <Head title="Daftar Akun Investor" />

            <div className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="space-y-1">
                    <h1 className="text-xl font-bold text-slate-900">Buat Akun Investor</h1>
                    <p className="text-xs text-slate-600">
                        Mulai simpan Blueprint Peta Finansial Anda dan pantau konsistensi menabung setiap bulan.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="space-y-1.5">
                        <label htmlFor="reg-name" className="block text-xs font-medium text-slate-700">
                            Nama Lengkap
                        </label>
                        <input
                            id="reg-name"
                            type="text"
                            autoComplete="name"
                            required
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                        />
                        {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="reg-email" className="block text-xs font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            id="reg-email"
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
                        <label htmlFor="reg-password" className="block text-xs font-medium text-slate-700">
                            Kata Sandi (Minimal 8 karakter)
                        </label>
                        <input
                            id="reg-password"
                            type="password"
                            autoComplete="new-password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                        />
                        {errors.password && <p className="text-xs text-red-600">{errors.password}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="reg-password-confirm" className="block text-xs font-medium text-slate-700">
                            Ulangi Kata Sandi
                        </label>
                        <input
                            id="reg-password-confirm"
                            type="password"
                            autoComplete="new-password"
                            required
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                        {processing ? 'Mendaftarkan...' : 'Daftar & Masuk'}
                    </button>
                </form>

                <p className="mt-5 text-center text-xs text-slate-600">
                    Sudah punya akun?{' '}
                    <Link href="/login" className="font-semibold text-emerald-700 hover:underline">
                        Masuk di sini
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
