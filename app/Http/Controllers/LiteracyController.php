<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LiteracyController extends Controller
{
    /**
     * Display the curated classic wisdom library and Pre-Test/Post-Test literacy evaluation (FR-E1, FR-E2).
     */
    public function __invoke(Request $request): Response
    {
        return Inertia::render('Literacy', [
            'classicBooks' => $this->classicBooks(),
            'quizQuestions' => $this->quizQuestions(),
        ]);
    }

    /**
     * Curated behavioral finance wisdom adapted to IDX/BEI retail context (FR-E1).
     *
     * @return array<int, array{title: string, author: string, core_concept: string, idx_application: string, quote: string}>
     */
    private function classicBooks(): array
    {
        return [
            [
                'title' => 'The Intelligent Investor',
                'author' => 'Benjamin Graham',
                'core_concept' => 'Mr. Market & Margin of Safety',
                'idx_application' => 'Anggap naik-turunnya IHSG harian sebagai penawaran harga, bukan penentu nilai usaha. Selalu cari diskon pelindung minimal 30% di bawah nilai wajarnya sebelum membeli.',
                'quote' => 'Investasi yang paling cerdas adalah yang paling mirip dengan cara menjalankan bisnis nyata.',
            ],
            [
                'title' => 'The Essays of Warren Buffett',
                'author' => 'Warren Buffett',
                'core_concept' => 'Pahami Bisnisnya & Keunggulan Tahan Lama',
                'idx_application' => 'Hindari saham gorengan yang hanya viral di media sosial tanpa paham cara perusahaan menghasilkan uang. Utamakan perusahaan dengan uang kas positif dan bagi hasil dividen rutin.',
                'quote' => 'Pasar saham adalah mekanisme pemindahan kekayaan dari orang yang tidak sabar kepada orang yang sabar.',
            ],
            [
                'title' => 'The Psychology of Money',
                'author' => 'Morgan Housel',
                'core_concept' => 'Rasa Cukup & Ketahanan Mental Jangka Panjang',
                'idx_application' => 'Kekayaan dibangun oleh konsistensi menabung dan kemampuan bertahan tidak panik saat krisis 1998, 2008, atau 2020 — bukan dari menebak harga setiap hari.',
                'quote' => 'Berhasil dalam investasi bukan soal menjadi jenius, melainkan berperilaku wajar dan konsisten.',
            ],
        ];
    }

    /**
     * Five-question behavioral bias and compounding quiz for Pre-Test vs Post-Test (FR-E2).
     *
     * @return array<int, array{id: string, prompt: string, options: array<int, string>, correct_index: int, explanation: string}>
     */
    private function quizQuestions(): array
    {
        return [
            [
                'id' => 'q1_fca_fomo',
                'prompt' => 'Sebuah saham lapis ketiga yang terus merugi naik 200% karena viral di media sosial. Apa risiko terbesarnya di BEI?',
                'options' => [
                    'Otomatis masuk daftar saham unggulan bulan depan.',
                    'Rentan dihentikan perdagangannya, masuk Papan Pemantauan Khusus (FCA), dan sulit dijual kembali sehingga ritel terjebak rugi.',
                    'Pasti membagikan dividen besar setiap tiga bulan.',
                ],
                'correct_index' => 1,
                'explanation' => 'Harga saham yang naik tanpa dukungan keuntungan usaha berisiko masuk Papan Pemantauan Khusus (FCA) dengan pembeli yang sangat sepi saat harga berbalik turun.',
            ],
            [
                'id' => 'q2_margin_of_safety',
                'prompt' => 'Jika perkiraan harga wajar sebuah saham Rp4.000 dan ditawarkan di pasar Rp2.800, berapa batas aman diskonnya (Margin of Safety)?',
                'options' => [
                    '30% lebih murah dari nilai wajarnya.',
                    '12% lebih mahal dari nilai wajarnya.',
                    '0% karena harus membeli saat harga sudah naik tinggi.',
                ],
                'correct_index' => 0,
                'explanation' => 'Margin of Safety = ((4.000 - 2.800) / 4.000) × 100% = 30%, memberi ruang aman apabila perkiraan bisnis sedikit meleset.',
            ],
            [
                'id' => 'q3_red_flag',
                'prompt' => 'Ada tawaran investasi yang menjanjikan untung pasti 3% per bulan (36% per tahun) tanpa risiko rugi. Apa status kewajarannya?',
                'options' => [
                    'Wajar karena setara bunga deposito bank.',
                    'Bahaya / Indikasi Skema Ponzi karena menjanjikan di atas 1% per bulan tanpa risiko.',
                    'Aman selama promosinya ramai di media sosial.',
                ],
                'correct_index' => 1,
                'explanation' => 'Rata-rata pertumbuhan indeks saham 20 tahun berada di kisaran 10,5%–12,5% per tahun dan nilainya naik-turun. Janji >1%/bulan pasti untung adalah ciri kuat skema bodong.',
            ],
            [
                'id' => 'q4_sandwich_allocation',
                'prompt' => 'Seorang pekerja Generasi Sandwich (menanggung anak sekaligus orang tua) ingin mulai berinvestasi. Prinsip mana yang paling tepat?',
                'options' => [
                    'Masukkan 100% uangnya ke saham berisiko tinggi agar cepat kaya.',
                    'Siapkan sabuk pengaman dana darurat (20%–25% RDPU) dan SBN (40%–50%) terlebih dahulu sebelum porsi saham.',
                    'Habiskan tabungan untuk cicilan barang konsumtif.',
                ],
                'correct_index' => 1,
                'explanation' => 'Pos aman dan likuid mencegah seseorang terpaksa menjual investasi dalam kondisi rugi saat ada kebutuhan darurat keluarga.',
            ],
            [
                'id' => 'q5_crisis_overtrading',
                'prompt' => 'Dalam jangka 30 tahun, mengapa penabung rutin yang sabar umumnya jauh lebih untung daripada trader harian?',
                'options' => [
                    'Tidak terus-terusan terpotong fee beli/jual dan tidak panik menjual rugi saat pasar krisis.',
                    'Karena penabung rutin bebas dari inflasi.',
                    'Karena jual-beli harian tidak dikenakan biaya broker.',
                ],
                'correct_index' => 0,
                'explanation' => 'Biaya broker (0,15% beli + 0,25% jual) yang dibayar berulang kali serta salah waktu jual-beli menggerus hasil pertumbuhan majemuk secara drastis.',
            ],
        ];
    }
}
