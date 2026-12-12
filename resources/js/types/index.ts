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

export type SimulatorTab = 'profiler' | 'compounding';

export interface ProfileSyncPayload {
    age: number;
    monthlyBudget: number;
    expectedReturnPct: number;
    years: number;
}
