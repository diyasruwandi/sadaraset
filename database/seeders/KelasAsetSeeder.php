<?php

namespace Database\Seeders;

use App\Models\KelasAset;
use Illuminate\Database\Seeder;

class KelasAsetSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            [
                'code' => 'RDPU',
                'name' => 'Reksa Dana Pasar Uang (RDPU)',
                'historical_return_min' => 4.80,
                'historical_return_max' => 5.50,
                'default_benchmark_cagr' => 5.15,
                'volatility_level' => 'LOW',
                'description' => 'Sangat rendah risiko & likuid. Rujukan rata-rata suku bunga deposito bank BUKU IV + SBI 2004–2024.',
            ],
            [
                'code' => 'SBN',
                'name' => 'Surat Berharga Negara (SBN Ritel)',
                'historical_return_min' => 6.00,
                'historical_return_max' => 6.80,
                'default_benchmark_cagr' => 6.40,
                'volatility_level' => 'LOW',
                'description' => 'Risiko rendah & dijamin negara. Rujukan seri penerbitan ORI & SBR Kemenkeu RI 2014–2024.',
            ],
            [
                'code' => 'GOLD',
                'name' => 'Emas Batangan Logam Mulia',
                'historical_return_min' => 7.50,
                'historical_return_max' => 9.00,
                'default_benchmark_cagr' => 8.25,
                'volatility_level' => 'MODERATE',
                'description' => 'Pelindung nilai jangka panjang terhadap inflasi. Rujukan harga spot emas PT Antam Tbk 2003–2023.',
            ],
            [
                'code' => 'INDEX_STOCK',
                'name' => 'Reksa Dana Indeks / Saham Blue Chip',
                'historical_return_min' => 10.50,
                'historical_return_max' => 12.50,
                'default_benchmark_cagr' => 11.50,
                'volatility_level' => 'HIGH',
                'description' => 'Fluktuatif jangka pendek, pertumbuhan tinggi jangka panjang. Rujukan CAGR IHSG & IDX30 20 tahun.',
            ],
        ];

        foreach ($data as $item) {
            KelasAset::updateOrCreate(
                ['code' => $item['code']],
                $item
            );
        }
    }
}
