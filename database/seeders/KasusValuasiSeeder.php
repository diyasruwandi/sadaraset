<?php

namespace Database\Seeders;

use App\Models\KasusValuasi;
use Illuminate\Database\Seeder;

class KasusValuasiSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            [
                'emiten_symbol' => 'EMITEN-A',
                'case_type' => 'FCA_TRAP',
                'title' => 'Jebakan Saham Lapis Ketiga & Papan Pemantauan Khusus (FCA)',
                'description' => 'Emiten dengan fundamental merugi berturut-turut, namun harganya melesat karena narasi viral media sosial. Saat euforia mereda, saham terkena suspensi, masuk Papan Pemantauan Khusus (FCA), dan likuiditas terkunci sehingga investor ritel menjadi exit liquidity.',
                'fair_value_estimate' => 50.00,
                'market_price_peak' => 1250.00,
                'financial_outcome_metrics' => [
                    'per' => 'Negatif (Rugi)',
                    'pbv' => '18.5x',
                    'dividend_yield' => '0%',
                    'operating_cashflow' => 'Negatif',
                    'status' => 'Terkunci di Papan FCA',
                ],
            ],
            [
                'emiten_symbol' => 'EMITEN-B',
                'case_type' => 'VALUE_COMPOUNDER',
                'title' => 'Saham Fundamental Kuat dengan Margin of Safety',
                'description' => 'Perusahaan dengan arus kas operasional positif, utang terkendali, dan rutin membagikan dividen selama lebih dari 10 tahun. Dibeli saat pasar pesimis di bawah nilai wajarnya sehingga memberikan perlindungan modal sekaligus pertumbuhan jangka panjang.',
                'fair_value_estimate' => 4500.00,
                'market_price_peak' => 3150.00,
                'financial_outcome_metrics' => [
                    'per' => '9.2x',
                    'pbv' => '1.3x',
                    'dividend_yield' => '5.8%',
                    'operating_cashflow' => 'Positif & Tumbuh',
                    'status' => 'Papan Utama (Likuid)',
                ],
            ],
        ];

        foreach ($data as $item) {
            KasusValuasi::updateOrCreate(
                ['emiten_symbol' => $item['emiten_symbol']],
                $item
            );
        }
    }
}
