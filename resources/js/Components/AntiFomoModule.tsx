import type { ValuationCase } from '../types';
import AssetVsLiabilityCard from './AssetVsLiabilityCard';
import GrahamValuationLab from './GrahamValuationLab';
import PojkDisclaimer from './PojkDisclaimer';
import RedFlagDetectorCard from './RedFlagDetectorCard';

interface AntiFomoModuleProps {
    fixedBenchmarkPct: number;
    equityBenchmarkPct: number;
    valuationCases: ValuationCase[];
}

export default function AntiFomoModule({
    fixedBenchmarkPct,
    equityBenchmarkPct,
    valuationCases,
}: AntiFomoModuleProps) {
    return (
        <section id="modul-antifomo" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
                <AssetVsLiabilityCard equityBenchmarkPct={equityBenchmarkPct} />
                <RedFlagDetectorCard fixedBenchmarkPct={fixedBenchmarkPct} />
            </div>

            <GrahamValuationLab valuationCases={valuationCases} />

            <PojkDisclaimer compact />
        </section>
    );
}
