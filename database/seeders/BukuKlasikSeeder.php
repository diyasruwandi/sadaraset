<?php

namespace Database\Seeders;

use App\Models\BukuKlasik;
use Illuminate\Database\Seeder;

class BukuKlasikSeeder extends Seeder
{
    public function run(): void
    {
        $books = [
            [
                'title' => 'The Intelligent Investor',
                'author' => 'Benjamin Graham',
                'core_concept' => 'Mr. Market & Margin of Safety',
                'idx_application' => 'Anggap naik-turunnya IHSG harian sebagai penawaran harga, bukan penentu nilai usaha. Selalu cari diskon pelindung minimal 30% di bawah nilai wajarnya sebelum membeli.',
                'quote' => 'Investasi yang paling cerdas adalah yang paling mirip dengan cara menjalankan bisnis nyata.',
                'sort_order' => 1,
            ],
            [
                'title' => 'The Essays of Warren Buffett',
                'author' => 'Warren Buffett',
                'core_concept' => 'Pahami Bisnisnya & Keunggulan Tahan Lama',
                'idx_application' => 'Hindari saham gorengan yang hanya viral di media sosial tanpa paham cara perusahaan menghasilkan uang. Utamakan perusahaan dengan uang kas positif dan bagi hasil dividen rutin.',
                'quote' => 'Pasar saham adalah mekanisme pemindahan kekayaan dari orang yang tidak sabar kepada orang yang sabar.',
                'sort_order' => 2,
            ],
            [
                'title' => 'The Psychology of Money',
                'author' => 'Morgan Housel',
                'core_concept' => 'Rasa Cukup & Ketahanan Mental Jangka Panjang',
                'idx_application' => 'Kekayaan dibangun oleh konsistensi menabung dan kemampuan bertahan tidak panik saat krisis 1998, 2008, atau 2020 — bukan dari menebak harga setiap hari.',
                'quote' => 'Berhasil dalam investasi bukan soal menjadi jenius, melainkan berperilaku wajar dan konsisten.',
                'sort_order' => 3,
            ],
        ];

        foreach ($books as $book) {
            BukuKlasik::updateOrCreate(
                ['title' => $book['title']],
                $book
            );
        }
    }
}
