import type { HistoricalCrisis } from '../types';
import CrisisTimeMachineCard from './CrisisTimeMachineCard';
import DisciplineComparisonCard from './DisciplineComparisonCard';
import PojkDisclaimer from './PojkDisclaimer';

interface DisciplineModuleProps {
    defaultMonthlyBudget: number;
    equityBenchmarkPct: number;
    crises: HistoricalCrisis[];
}

export default function DisciplineModule({
    defaultMonthlyBudget,
    equityBenchmarkPct,
    crises,
}: DisciplineModuleProps) {
    return (
        <section id="modul-disiplin" className="space-y-6">
            <DisciplineComparisonCard
                defaultMonthlyBudget={defaultMonthlyBudget}
                equityBenchmarkPct={equityBenchmarkPct}
            />

            <CrisisTimeMachineCard crises={crises} defaultMonthlyBudget={defaultMonthlyBudget} />

            <PojkDisclaimer compact />
        </section>
    );
}
