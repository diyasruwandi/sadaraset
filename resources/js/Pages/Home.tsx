import { useEffect, useMemo, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { calculateAssetAllocation, ENGINE_CONSTANTS } from '../financial-engine';
import AppLayout from '../Layouts/AppLayout';
import AntiFomoModule from '../Components/AntiFomoModule';
import DisciplineModule from '../Components/DisciplineModule';
import HeroSection from '../Components/HeroSection';
import ProfilerModule from '../Components/ProfilerModule';
import CompoundingModule from '../Components/CompoundingModule';
import type {
    AssetBenchmarks,
    AssetClass,
    CompoundingState,
    HistoricalCrisis,
    ProfilerState,
    SharedPageProps,
    SimulatorTab,
    ValuationCase,
} from '../types';

const STORAGE_KEY = 'sadaraset_modul_ab_v1';

const WORKSPACE_TABS: ReadonlyArray<{ id: SimulatorTab; label: string }> = [
    { id: 'profiler', label: '01. Bagi Pos Uang' },
    { id: 'compounding', label: '02. Hitung Hasil Nabung' },
    { id: 'antifomo', label: '03. Cek Aman vs Jebakan' },
    { id: 'disiplin', label: '04. Uji Sabar & Krisis' },
];

interface HomeProps {
    assetClasses: AssetClass[];
    assetBenchmarks: AssetBenchmarks;
    valuationCases: ValuationCase[];
    crises: HistoricalCrisis[];
}

interface PersistedWorkspace {
    activeTab?: SimulatorTab;
    profiler?: ProfilerState;
    compounding?: CompoundingState;
}

function getDefaultProfiler(): ProfilerState {
    return {
        age: 26,
        monthlyBudget: 1500000,
        burdenCategory: 0,
    };
}

function buildSyncedFields(profiler: ProfilerState, assetBenchmarks: AssetBenchmarks) {
    const allocation = calculateAssetAllocation({
        age: profiler.age,
        monthlyBudget: profiler.monthlyBudget,
        burdenCategory: profiler.burdenCategory,
        assetBenchmarks,
    });

    return {
        monthlyContribution: profiler.monthlyBudget,
        annualReturnPct: allocation.weightedExpectedReturnPct,
        years: Math.max(5, allocation.yearsToRetirement || 15),
    };
}

function getDefaultCompounding(
    profiler: ProfilerState,
    assetBenchmarks: AssetBenchmarks,
): CompoundingState {
    return {
        ...buildSyncedFields(profiler, assetBenchmarks),
        stepUpPct: 5,
        inflationPct: ENGINE_CONSTANTS.DEFAULT_INFLATION_PCT,
        targetAmount: 3000000000,
        dailyExpense: 35000,
        syncedFromProfiler: true,
    };
}

function readStoredWorkspace(): PersistedWorkspace | null {
    if (typeof window === 'undefined' || !window.localStorage) {
        return null;
    }

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as PersistedWorkspace) : null;
    } catch {
        return null;
    }
}

export default function Home({ assetClasses, assetBenchmarks, valuationCases, crises }: HomeProps) {
    const { props } = usePage<SharedPageProps>();
    const authUser = props.auth?.user ?? null;

    const initialData = useMemo(() => {
        const stored = readStoredWorkspace();
        const profiler = stored?.profiler ?? getDefaultProfiler();
        const compounding = stored?.compounding ?? getDefaultCompounding(profiler, assetBenchmarks);
        const activeTab: SimulatorTab =
            stored?.activeTab === 'compounding' ||
            stored?.activeTab === 'antifomo' ||
            stored?.activeTab === 'disiplin'
                ? stored.activeTab
                : 'profiler';

        return { activeTab, profiler, compounding };
    }, [assetBenchmarks]);

    const [activeTab, setActiveTab] = useState<SimulatorTab>(initialData.activeTab);
    const [profiler, setProfiler] = useState<ProfilerState>(initialData.profiler);
    const [compounding, setCompounding] = useState<CompoundingState>(initialData.compounding);

    useEffect(() => {
        if (typeof window === 'undefined' || !window.localStorage) {
            return;
        }

        try {
            window.localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({ activeTab, profiler, compounding }),
            );
        } catch {
            // Ignore storage quota errors
        }
    }, [activeTab, profiler, compounding]);

    function handleProfilerChange(nextProfiler: ProfilerState) {
        setProfiler(nextProfiler);

        if (compounding.syncedFromProfiler) {
            setCompounding((prev) => ({
                ...prev,
                ...buildSyncedFields(nextProfiler, assetBenchmarks),
            }));
        }
    }

    function handleResyncFromProfiler() {
        setCompounding((prev) => ({
            ...prev,
            ...buildSyncedFields(profiler, assetBenchmarks),
            syncedFromProfiler: true,
        }));
    }

    function handleResetDefaults() {
        const nextProfiler = getDefaultProfiler();
        const nextCompounding = getDefaultCompounding(nextProfiler, assetBenchmarks);
        setProfiler(nextProfiler);
        setCompounding(nextCompounding);
        setActiveTab('profiler');
    }

    function handleSaveCurrentBlueprint() {
        const allocation = calculateAssetAllocation({
            age: profiler.age,
            monthlyBudget: profiler.monthlyBudget,
            burdenCategory: profiler.burdenCategory,
            assetBenchmarks,
        });

        router.post('/blueprint', {
            profile_age: profiler.age,
            burden_category: profiler.burdenCategory,
            monthly_budget: compounding.monthlyContribution,
            target_future_value: compounding.targetAmount,
            target_horizon_years: compounding.years,
            allocation_cash_pct: allocation.allocation.cashPct,
            allocation_fixed_pct: allocation.allocation.fixedPct,
            allocation_equity_pct: allocation.allocation.equityPct,
            behavioral_contract_signed: false,
        });
    }

    return (
        <AppLayout>
            <Head title="Bagi Pos Uang, Hitung Hasil Nabung & Uji Ketahanan" />

            <div className="space-y-8">
                <HeroSection assetClasses={assetClasses} onSelectTab={setActiveTab} />

                <div id="simulator-workspace" className="scroll-mt-6 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200">
                        <nav className="-mb-px flex flex-wrap gap-6">
                            {WORKSPACE_TABS.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`border-b-2 px-1 py-3 text-sm font-medium transition ${
                                        activeTab === tab.id
                                            ? 'border-emerald-600 text-emerald-700'
                                            : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </nav>

                        <button
                            type="button"
                            onClick={handleResetDefaults}
                            className="pb-2 text-xs text-slate-500 hover:text-slate-800 sm:pb-0"
                        >
                            Reset Simulasi
                        </button>
                    </div>

                    {activeTab === 'profiler' && (
                        <ProfilerModule
                            profiler={profiler}
                            assetBenchmarks={assetBenchmarks}
                            onChange={handleProfilerChange}
                            onGoToCompounding={() => {
                                handleResyncFromProfiler();
                                setActiveTab('compounding');
                            }}
                        />
                    )}

                    {activeTab === 'compounding' && (
                        <CompoundingModule
                            currentAge={profiler.age}
                            state={compounding}
                            onChange={setCompounding}
                            onResyncFromProfiler={handleResyncFromProfiler}
                        />
                    )}

                    {activeTab === 'antifomo' && (
                        <AntiFomoModule
                            fixedBenchmarkPct={assetBenchmarks?.fixed ?? 6.4}
                            equityBenchmarkPct={assetBenchmarks?.equity ?? 11.5}
                            valuationCases={valuationCases}
                        />
                    )}

                    {activeTab === 'disiplin' && (
                        <DisciplineModule
                            defaultMonthlyBudget={profiler.monthlyBudget}
                            equityBenchmarkPct={assetBenchmarks?.equity ?? 11.5}
                            crises={crises}
                        />
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white px-5 py-4">
                        <div className="text-xs">
                            <p className="font-semibold text-slate-900">
                                Simpan Hasil Simulasi Ini ke Ruang Investor?
                            </p>
                            <p className="mt-0.5 text-slate-500">
                                Simpan pembagian aset, tandatangani komitmen anti-FOMO, dan cetak Blueprint 1-Halaman A4.
                            </p>
                        </div>

                        {authUser ? (
                            <button
                                type="button"
                                onClick={handleSaveCurrentBlueprint}
                                className="rounded-md bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-700"
                            >
                                Simpan ke Ruang Investor
                            </button>
                        ) : (
                            <Link
                                href="/login"
                                className="rounded-md bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-700"
                            >
                                Masuk / Daftar untuk Simpan
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
