<?php

namespace Database\Seeders;

use App\Models\SejarahKrisis;
use Illuminate\Database\Seeder;

class SejarahKrisisSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            [
                'crisis_name' => 'Krisis Moneter Asia 1998',
                'period_year' => '1997-1998',
                'ihsg_max_drawdown_pct' => -65.00,
                'recovery_duration_months' => 60,
                'lesson_learned' => 'Depresiasi Rupiah dan lonjakan suku bunga memicu kepanikan massal. Investor yang bertahan dan terus melakukan DCA di aset berkualitas meraih pemulihan besar dalam 5 tahun berikutnya.',
                'context_data' => [
                    'labels' => ['Jul 97', 'Des 97', 'Sep 98', 'Jun 99', 'Des 00', 'Des 02', 'Des 03'],
                    'index_points' => [100, 56, 35, 88, 58, 59, 105],
                ],
            ],
            [
                'crisis_name' => 'Krisis Keuangan Global 2008',
                'period_year' => '2008',
                'ihsg_max_drawdown_pct' => -58.00,
                'recovery_duration_months' => 24,
                'lesson_learned' => 'Koreksi lebih dari 50% dalam hitungan bulan akibat krisis likuiditas global (Subprime Mortgage). Pasar pulih ke rekor tertinggi baru hanya dalam 2 tahun bagi investor yang tidak panic selling.',
                'context_data' => [
                    'labels' => ['Jan 08', 'Jun 08', 'Okt 08', 'Mar 09', 'Des 09', 'Okt 10'],
                    'index_points' => [100, 86, 42, 52, 92, 130],
                ],
            ],
            [
                'crisis_name' => 'Pandemi COVID-19',
                'period_year' => '2020',
                'ihsg_max_drawdown_pct' => -37.50,
                'recovery_duration_months' => 11,
                'lesson_learned' => 'Penurunan mendadak hingga memicu trading halt berkali-kali di Maret 2020. Investor disiplin yang memanfaatkan diskon valuasi melalui DCA langsung mencatatkan profit kurang dari 1 tahun.',
                'context_data' => [
                    'labels' => ['Jan 20', 'Mar 20', 'Jun 20', 'Sep 20', 'Des 20', 'Feb 21'],
                    'index_points' => [100, 62.5, 78, 77, 95, 102],
                ],
            ],
        ];

        foreach ($data as $item) {
            SejarahKrisis::updateOrCreate(
                ['crisis_name' => $item['crisis_name']],
                $item
            );
        }
    }
}
