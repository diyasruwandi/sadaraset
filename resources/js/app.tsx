import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';

interface InertiaPageModule {
    default: ComponentType<Record<string, unknown>>;
}

createInertiaApp({
    title: (title) => (title ? `${title} — SadarAset` : 'SadarAset — Bagi Pos Uang & Hitung Hasil Nabung'),
    resolve: (name) => {
        const pages = import.meta.glob<InertiaPageModule>('./Pages/**/*.tsx', { eager: true });
        return pages[`./Pages/${name}.tsx`];
    },
    setup({ el, App, props }) {
        if (!el) {
            return;
        }
        createRoot(el).render(<App {...props} />);
    },
});
