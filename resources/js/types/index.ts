export type VolatilityLevel = 'LOW' | 'MODERATE' | 'HIGH';

export interface AssetClass {
    id: number;
    code: string;
    name: string;
    historical_return_min: string | number;
    historical_return_max: string | number;
    default_benchmark_cagr: string | number;
    volatility_level: VolatilityLevel;
    description: string;
}

export interface AssetBenchmarks {
    cash: number;
    fixed: number;
    equity: number;
}

export type ValuationCaseType = 'FCA_TRAP' | 'VALUE_COMPOUNDER';

export interface ValuationCase {
    id: number;
    emiten_symbol: string;
    case_type: ValuationCaseType;
    title: string;
    description: string;
    fair_value_estimate: string | number;
    market_price_peak: string | number;
    financial_outcome_metrics: Record<string, string>;
}

export interface CrisisContextData {
    labels: string[];
    index_points: number[];
}

export interface HistoricalCrisis {
    id: number;
    crisis_name: string;
    period_year: string;
    ihsg_max_drawdown_pct: string | number;
    recovery_duration_months: number;
    lesson_learned: string;
    context_data: CrisisContextData;
}

export interface ClassicBook {
    title: string;
    author: string;
    core_concept: string;
    idx_application: string;
    quote: string;
}

export interface LiteracyQuizQuestion {
    id: string;
    prompt: string;
    options: string[];
    correct_index: number;
    explanation: string;
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export interface FlashMessages {
    success?: string | null;
    error?: string | null;
}

export interface SharedPageProps {
    auth: {
        user: AuthUser | null;
    };
    flash: FlashMessages;
    [key: string]: unknown;
}

export interface FinancialBlueprint {
    id: number;
    user_id: number;
    profile_age: number;
    burden_category: 0 | 1 | 2;
    monthly_budget: string | number;
    target_future_value: string | number;
    target_horizon_years: number;
    allocation_cash_pct: string | number;
    allocation_fixed_pct: string | number;
    allocation_equity_pct: string | number;
    behavioral_contract_signed: boolean;
    created_at: string;
}

export type TargetAssetCode = 'RDPU' | 'SBN' | 'GOLD' | 'INDEX_STOCK';
export type EmotionalState = 'Tenang' | 'Cemas' | 'Serakah' | 'FOMO';

export interface DisciplineLog {
    id: number;
    user_id: number;
    log_date: string;
    nominal_invested: string | number;
    target_asset_class: TargetAssetCode;
    disciplined_status: boolean;
    emotional_state: EmotionalState;
    created_at: string;
}

export type SimulatorTab = 'profiler' | 'compounding' | 'antifomo' | 'disiplin';

export interface ProfilerState {
    age: number;
    monthlyBudget: number;
    burdenCategory: 0 | 1 | 2;
}

export interface CompoundingState {
    monthlyContribution: number;
    annualReturnPct: number;
    years: number;
    stepUpPct: number;
    inflationPct: number;
    targetAmount: number;
    dailyExpense: number;
    syncedFromProfiler: boolean;
}
