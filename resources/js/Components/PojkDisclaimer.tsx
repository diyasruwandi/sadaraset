interface PojkDisclaimerProps {
    compact?: boolean;
}

export default function PojkDisclaimer({ compact = false }: PojkDisclaimerProps) {
    return (
        <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-xs leading-relaxed text-blue-900">
            <span className="font-semibold">Catatan Edukasi (Sesuai Aturan OJK):</span>{' '}
            {compact
                ? 'Hasil ini hanyalah simulasi belajar berdasarkan catatan sejarah investasi dan bukan ajakan membeli atau menjual produk saham tertentu.'
                : 'Seluruh pembagian pos dan proyeksi angka di SadarAset bersifat simulasi edukasi berbasis data historis 20 tahun, tidak menyebut kode saham tertentu untuk dibeli, dan bukan layanan penasihat investasi berbayar sesuai ketentuan OJK/POJK.'}
        </div>
    );
}
