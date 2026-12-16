<?php

namespace Database\Seeders;

use App\Models\KuisLiterasi;
use Illuminate\Database\Seeder;

class KuisLiterasiSeeder extends Seeder
{
    public function run(): void
    {
        $questions = [
            [
                'slug' => 'q1_fca_fomo',
                'prompt' => 'Sebuah saham lapis ketiga yang terus merugi naik 200% karena viral di media sosial. Apa risiko terbesarnya di BEI?',
                'options' => [
                    'Otomatis masuk daftar saham unggulan bulan depan.',
                    'Rentan dihentikan perdagangannya, masuk Papan Pemantauan Khusus (FCA), dan sulit dijual kembali sehingga ritel terjebak rugi.',
                    'Pasti membagikan dividen besar setiap tiga bulan.',
                ],
                'correct_index' => 1,
                'explanation' => 'Harga saham yang naik tanpa dukungan keuntungan usaha berisiko masuk Papan Pemantauan Khusus (FCA) dengan pembeli yang sangat sepi saat harga berbalik turun.',
                'sort_order' => 1,
            ],
            [
                'slug' => 'q2_margin_of_safety',
                'prompt' => 'Jika perkiraan harga wajar sebuah saham Rp4.000 dan ditawarkan di pasar Rp2.800, berapa batas aman diskonnya (Margin of Safety)?',
                'options' => [
                    '30% lebih murah dari nilai wajarnya.',
                    '12% lebih mahal dari nilai wajarnya.',
                    '0% karena harus membeli saat harga sudah naik tinggi.',
                ],
                'correct_index' => 0,
                'explanation' => 'Margin of Safety = ((4.000 - 2.800) / 4.000) × 100% = 30%, memberi ruang aman apabila perkiraan bisnis sedikit meleset.',
                'sort_order' => 2,
            ],
            [
                'slug' => 'q3_red_flag',
                'prompt' => 'Ada tawaran investasi yang menjanjikan untung pasti 3% per bulan (36% per tahun) tanpa risiko rugi. Apa status kewajarannya?',
                'options' => [
                    'Wajar karena setara bunga deposito bank.',
                    'Bahaya / Indikasi Skema Ponzi karena menjanjikan di atas 1% per bulan tanpa risiko.',
                    'Aman selama promosinya ramai di media sosial.',
                ],
                'correct_index' => 1,
                'explanation' => 'Rata-rata pertumbuhan indeks saham 20 tahun berada di kisaran 10,5%–12,5% per tahun dan nilainya naik-turun. Janji >1%/bulan pasti untung adalah ciri kuat skema bodong.',
                'sort_order' => 3,
            ],
            [
                'slug' => 'q4_sandwich_allocation',
                'prompt' => 'Seorang pekerja Generasi Sandwich (menanggung anak sekaligus orang tua) ingin mulai berinvestasi. Prinsip mana yang paling tepat?',
                'options' => [
                    'Masukkan 100% uangnya ke saham berisiko tinggi agar cepat kaya.',
                    'Siapkan sabuk pengaman dana darurat (20%–25% RDPU) dan SBN (40%–50%) terlebih dahulu sebelum porsi saham.',
                    'Habiskan tabungan untuk cicilan barang konsumtif.',
                ],
                'correct_index' => 1,
                'explanation' => 'Pos aman dan likuid mencegah seseorang terpaksa menjual investasi dalam kondisi rugi saat ada kebutuhan darurat keluarga.',
                'sort_order' => 4,
            ],
            [
                'slug' => 'q5_crisis_overtrading',
                'prompt' => 'Dalam jangka 30 tahun, mengapa penabung rutin yang sabar umumnya jauh lebih untung daripada trader harian?',
                'options' => [
                    'Tidak terus-terusan terpotong fee beli/jual dan tidak panik menjual rugi saat pasar krisis.',
                    'Karena penabung rutin bebas dari inflasi.',
                    'Karena jual-beli harian tidak dikenakan biaya broker.',
                ],
                'correct_index' => 0,
                'explanation' => 'Biaya broker (0,15% beli + 0,25% jual) yang dibayar berulang kali serta salah waktu jual-beli menggerus hasil pertumbuhan majemuk secara drastis.',
                'sort_order' => 5,
            ],
        ];

        foreach ($questions as $question) {
            KuisLiterasi::updateOrCreate(
                ['slug' => $question['slug']],
                $question
            );
        }
    }
}
