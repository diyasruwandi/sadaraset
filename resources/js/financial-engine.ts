import type { Chart as ChartInstance, ChartConfiguration, ChartType } from 'chart.js';
import type { AssetBenchmarks } from './types/index.ts';

/**
 * SadarAset Financial & Behavioral Calculation Engine
 *
 * Pure calculation functions isolated from DOM/framework state so every
 * formula can be tested deterministically and executed in-memory with zero
 * HTTP latency.
 */

export const ENGINE_CONSTANTS = Object.freeze({
    DEFAULT_INFLATION_PCT: 3.5,
    FORMAL_RETIREMENT_AGE: 56,
    REALISTIC_RETURN_CEILING_PCT: 15,
    CONSERVATIVE_RETURN_PCT: 12,
    BROKER_BUY_FEE_PCT: 0.15,
    BROKER_SELL_FEE_PCT: 0.25,
    BURDEN_LABELS: Object.freeze({
        0: 'Lajang Tanpa Tanggungan',
        1: 'Menikah dengan Anak',
        2: 'Sandwich Generation',
    } as const),
    POJK_DISCLAIMER:
        'Simulasi ini bersifat edukatif berdasarkan data historis terkurasi dan tidak merupakan saran investasi, ajakan membeli/menjual efek tertentu, maupun layanan penasihat investasi sesuai ketentuan POJK.',
});

export type BurdenCategory = 0 | 1 | 2;
export type StrategyMode =
    | 'SANDWICH_SHIELD'
    | 'CATCH_UP_PRESERVATION'
    | 'RUNWAY_GROWTH'
    | 'BALANCED_ACCUMULATION';

export interface AllocationInput {
    age?: number;
    monthlyBudget?: number;
    burdenCategory?: number;
    assetBenchmarks?: AssetBenchmarks;
}

export interface AllocationResult {
    age: number;
    burdenCategory: BurdenCategory;
    burdenLabel: string;
    catchUpMode: boolean;
    strategyMode: StrategyMode;
    strategyLabel: string;
    rationale: string;
    allocation: {
        cashPct: number;
        fixedPct: number;
        equityPct: number;
    };
    monthlyAmounts: {
        cash: number;
        fixed: number;
        equity: number;
    };
    defensiveBufferPct: number;
    liquidityFlexibilityLabel: string;
    weightedExpectedReturnPct: number;
    yearsToRetirement: number;
    disclaimer: string;
}

export interface ForwardDcaInput {
    currentAge?: number;
    monthlyContribution?: number;
    annualReturnPct?: number;
    years?: number;
    stepUpPct?: number;
    inflationPct?: number;
    initialPrincipal?: number;
    targetFutureValue?: number | null;
}

export interface ForwardDcaResult {
    labels: string[];
    principalSeries: number[];
    nominalSeries: number[];
    realSeries: number[];
    finalPrincipal: number;
    finalNominal: number;
    finalReal: number;
    totalInterestEarned: number;
    inflationErosionAmount: number;
    finalMonthlyContribution: number;
    estimatedFreedomAge: number | null;
    retiresBeforeFormalAge: boolean | null;
}

export interface ReverseGoalInput {
    targetAmount?: number;
    annualReturnPct?: number;
    years?: number;
    initialPrincipal?: number;
}

export interface ReverseGoalResult {
    targetAmount: number;
    years: number;
    annualReturnPct: number;
    monthlyRequired: number;
    dailyRequired: number;
    totalPrincipalNeeded: number;
    compoundingContribution: number;
    compoundingSharePct: number;
}

export interface LatteFactorInput {
    dailyExpense?: number;
    annualReturnPct?: number;
    horizons?: number[];
    inflationPct?: number;
}

export interface LatteProjection {
    years: number;
    totalPrincipal: number;
    futureValue: number;
    realValue: number;
    opportunityGain: number;
}

export interface LatteFactorResult {
    dailyExpense: number;
    monthlyEquivalent: number;
    yearlyEquivalent: number;
    projections: LatteProjection[];
}

export interface RealityCheckResult {
    expectedReturnPct: number;
    zone: 'GREEN' | 'YELLOW' | 'RED';
    statusLabel: string;
    isUnrealisticAlert: boolean;
    barFillPct: number;
    message: string;
}

export interface AssetVsLiabilityInput {
    initialCost?: number;
    depreciationPct?: number;
    assetReturnPct?: number;
    years?: number;
}

export interface AssetVsLiabilityResult {
    labels: string[];
    assetSeries: number[];
    liabilitySeries: number[];
    initialCost: number;
    finalAssetValue: number;
    finalLiabilityValue: number;
    wealthGap: number;
}

export interface MarginOfSafetyInput {
    fairValue?: number;
    buyPrice?: number;
    downsideFloorPrice?: number | null;
}

export interface MarginOfSafetyResult {
    isValid: boolean;
    fairValue?: number;
    buyPrice?: number;
    downsideFloorPrice?: number;
    marginOfSafetyPct: number;
    upsidePotentialPct: number;
    downsideRiskAmount: number;
    upsideRewardAmount: number;
    riskToRewardRatio: number | null;
    rewardToRiskRatio: number | null;
    status: 'INVALID_INPUT' | 'SAFE_MOS' | 'THIN_MOS' | 'OVERVALUED';
    statusLabel: string;
}

export type OfferPeriod = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface RedFlagInput {
    returnPct?: number;
    period?: OfferPeriod;
    isGuaranteed?: boolean;
}

export interface RedFlagResult {
    equivalentMonthlyPct: number;
    equivalentAnnualPct: number;
    riskLevel: 'DANGER_PONZI' | 'HIGH_ANOMALY' | 'MODERATE_CAUTION' | 'REASONABLE';
    badgeLabel: string;
    isFlagged: boolean;
    explanation: string;
}

export interface PatientVsHastyInput {
    monthlyContribution?: number;
    years?: number;
    annualMarketReturnPct?: number;
    hastyRoundTripsPerMonth?: number;
    buyFeePct?: number;
    sellFeePct?: number;
    behavioralDragAnnualPct?: number;
}

export interface PatientVsHastyResult {
    years: number;
    labels: string[];
    principalSeries: number[];
    patientSeries: number[];
    hastySeries: number[];
    totalPrincipal: number;
    finalPatientValue: number;
    finalHastyValue: number;
    patientFeesPaid: number;
    hastyFeesPaid: number;
    wealthAdvantage: number;
}

export interface CrisisRecoveryInput {
    labels?: string[];
    indexPoints?: number[];
    initialPortfolio?: number;
    dcaPerCheckpoint?: number;
}

export interface CrisisRecoveryResult {
    labels: string[];
    disciplinedSeries: number[];
    panicSellerSeries: number[];
    totalInvested: number;
    finalDisciplinedValue: number;
    finalPanicValue: number;
    recoveryAdvantage: number;
}

export interface QuizQuestion {
    id: string;
    correct_index: number;
}

export interface QuizEvaluationResult {
    totalQuestions: number;
    correctCount: number;
    scorePct: number;
    masteryLabel: string;
}

/**
 * Clamp a numeric value within [min, max].
 */
export function clampNumber(value: unknown, min: number, max: number): number {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
        return min;
    }

    return Math.min(Math.max(parsed, min), max);
}

/**
 * Round to nearest integer Rupiah for display/comparison consistency.
 */
export function roundIDR(value: number): number {
    if (!Number.isFinite(value)) {
        return 0;
    }

    return Math.round(value);
}

/**
 * Format number as Indonesian Rupiah string.
 */
export function formatIDR(value: number): string {
    const rounded = roundIDR(value);

    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(rounded);
}

/**
 * Modul A (FR-A1, FR-A2, FR-A3):
 * Compute adaptive asset allocation based on age, monthly capacity, and burden category.
 */
export function calculateAssetAllocation({
    age = 25,
    monthlyBudget = 1000000,
    burdenCategory = 0,
    assetBenchmarks = {
        cash: 5.15,
        fixed: 6.4,
        equity: 11.5,
    },
}: AllocationInput = {}): AllocationResult {
    const safeAge = clampNumber(age, 17, 65);
    const safeBudget = Math.max(0, Number(monthlyBudget) || 0);
    const numericBurden = Number(burdenCategory);
    const safeBurden: BurdenCategory =
        numericBurden === 0 || numericBurden === 1 || numericBurden === 2 ? numericBurden : 0;
    const catchUpMode = safeAge >= 40;

    let cashPct: number;
    let fixedPct: number;
    let equityPct: number;
    let strategyMode: StrategyMode;
    let strategyLabel: string;
    let rationale: string;

    if (safeBurden === 2) {
        strategyMode = 'SANDWICH_SHIELD';
        strategyLabel = catchUpMode
            ? 'Pelindung Sandwich Generation (Mode Hati-hati)'
            : 'Pelindung Keuangan Generasi Sandwich';

        if (safeAge >= 35) {
            cashPct = 25;
            fixedPct = 45;
            equityPct = 30;
        } else {
            cashPct = 20;
            fixedPct = 45;
            equityPct = 35;
        }

        rationale =
            'Karena Anda menopang dua generasi sekaligus, porsi dana darurat & tabungan aman diperbesar dulu agar keuangan keluarga tidak goyah saat ada kebutuhan mendadak.';
    } else if (catchUpMode) {
        strategyMode = 'CATCH_UP_PRESERVATION';
        strategyLabel = 'Fokus Jaga Modal & Kejar Pensiun (Usia 40+)';

        if (safeBurden === 1) {
            cashPct = 20;
            fixedPct = 50;
            equityPct = 30;
        } else {
            cashPct = 15;
            fixedPct = 45;
            equityPct = 40;
        }

        rationale =
            'Menjelang usia pensiun (56 tahun), mayoritas dana (60%–70%) dijaga di instrumen stabil agar hasil kerja keras Anda tidak mudah tergerus gejolak pasar.';
    } else if (safeAge <= 25) {
        strategyMode = 'RUNWAY_GROWTH';
        strategyLabel = 'Maksimalkan Waktu Muda (Usia 17–25)';

        if (safeBurden === 1) {
            cashPct = 10;
            fixedPct = 20;
            equityPct = 70;
        } else {
            cashPct = 5;
            fixedPct = 20;
            equityPct = 75;
        }

        rationale =
            'Waktu Anda masih sangat panjang (30+ tahun menuju pensiun). Porsi pertumbuhan bisa lebih besar karena masih punya banyak waktu melewati naik-turunnya pasar.';
    } else {
        strategyMode = 'BALANCED_ACCUMULATION';
        strategyLabel = 'Pertumbuhan Seimbang Usia Produktif';

        if (safeBurden === 1) {
            cashPct = 15;
            fixedPct = 40;
            equityPct = 45;
        } else {
            cashPct = 10;
            fixedPct = 30;
            equityPct = 60;
        }

        rationale =
            'Menyeimbangkan antara pertumbuhan jangka panjang dengan tabungan aman dan SBN untuk kebutuhan keluarga yang terus berjalan.';
    }

    const defensiveBufferPct = cashPct + fixedPct;
    let liquidityFlexibilityLabel = 'Seimbang';
    if (defensiveBufferPct >= 65) {
        liquidityFlexibilityLabel = 'Dana Aman Terjaga';
    } else if (defensiveBufferPct <= 30) {
        liquidityFlexibilityLabel = 'Fokus Tumbuh Jangka Panjang';
    }

    const weightedExpectedReturnPct = Number(
        (
            (cashPct * assetBenchmarks.cash +
                fixedPct * assetBenchmarks.fixed +
                equityPct * assetBenchmarks.equity) /
            100
        ).toFixed(2),
    );

    return {
        age: safeAge,
        burdenCategory: safeBurden,
        burdenLabel: ENGINE_CONSTANTS.BURDEN_LABELS[safeBurden],
        catchUpMode,
        strategyMode,
        strategyLabel,
        rationale,
        allocation: {
            cashPct,
            fixedPct,
            equityPct,
        },
        monthlyAmounts: {
            cash: roundIDR((safeBudget * cashPct) / 100),
            fixed: roundIDR((safeBudget * fixedPct) / 100),
            equity: roundIDR((safeBudget * equityPct) / 100),
        },
        defensiveBufferPct,
        liquidityFlexibilityLabel,
        weightedExpectedReturnPct,
        yearsToRetirement: Math.max(0, ENGINE_CONSTANTS.FORMAL_RETIREMENT_AGE - safeAge),
        disclaimer: ENGINE_CONSTANTS.POJK_DISCLAIMER,
    };
}

/**
 * Modul B (FR-B1):
 * Forward DCA & Step-Up Snowball Simulation with 3 curves.
 */
export function simulateForwardDCA({
    currentAge = 25,
    monthlyContribution = 1000000,
    annualReturnPct = 11.5,
    years = 30,
    stepUpPct = 5,
    inflationPct = ENGINE_CONSTANTS.DEFAULT_INFLATION_PCT,
    initialPrincipal = 0,
    targetFutureValue = null,
}: ForwardDcaInput = {}): ForwardDcaResult {
    const safeAge = clampNumber(currentAge, 17, 65);
    const safeYears = clampNumber(years, 1, 50);
    const safeMonthlyBase = Math.max(0, Number(monthlyContribution) || 0);
    const safeInitial = Math.max(0, Number(initialPrincipal) || 0);
    const safeReturnPct = clampNumber(annualReturnPct, 0, 100);
    const safeStepUpPct = clampNumber(stepUpPct, 0, 50);
    const safeInflationPct = clampNumber(inflationPct, 0, 30);

    const monthlyRate = safeReturnPct / 100 / 12;
    const inflationRate = safeInflationPct / 100;

    let balance = safeInitial;
    let totalPrincipal = safeInitial;
    let currentMonthly = safeMonthlyBase;
    let freedomAge: number | null = null;

    const labels: string[] = [`Thn 0 (${safeAge} th)`];
    const principalSeries: number[] = [roundIDR(totalPrincipal)];
    const nominalSeries: number[] = [roundIDR(balance)];
    const realSeries: number[] = [roundIDR(balance)];

    for (let year = 1; year <= safeYears; year++) {
        if (year > 1 && safeStepUpPct > 0) {
            currentMonthly *= 1 + safeStepUpPct / 100;
        }

        for (let month = 1; month <= 12; month++) {
            balance = (balance + currentMonthly) * (1 + monthlyRate);
            totalPrincipal += currentMonthly;
        }

        const realValue = balance / Math.pow(1 + inflationRate, year);
        const ageAtYear = safeAge + year;

        if (targetFutureValue && freedomAge === null && balance >= Number(targetFutureValue)) {
            freedomAge = ageAtYear;
        }

        labels.push(`Thn ${year} (${ageAtYear} th)`);
        principalSeries.push(roundIDR(totalPrincipal));
        nominalSeries.push(roundIDR(balance));
        realSeries.push(roundIDR(realValue));
    }

    const finalPrincipal = principalSeries[principalSeries.length - 1];
    const finalNominal = nominalSeries[nominalSeries.length - 1];
    const finalReal = realSeries[realSeries.length - 1];

    return {
        labels,
        principalSeries,
        nominalSeries,
        realSeries,
        finalPrincipal,
        finalNominal,
        finalReal,
        totalInterestEarned: Math.max(0, finalNominal - finalPrincipal),
        inflationErosionAmount: Math.max(0, finalNominal - finalReal),
        finalMonthlyContribution: roundIDR(currentMonthly),
        estimatedFreedomAge: freedomAge,
        retiresBeforeFormalAge:
            freedomAge !== null ? freedomAge <= ENGINE_CONSTANTS.FORMAL_RETIREMENT_AGE : null,
    };
}

/**
 * Modul B (FR-B2):
 * Reverse Goal Calculator.
 */
export function calculateReverseGoal({
    targetAmount = 3000000000,
    annualReturnPct = 11.5,
    years = 25,
    initialPrincipal = 0,
}: ReverseGoalInput = {}): ReverseGoalResult {
    const safeTarget = Math.max(0, Number(targetAmount) || 0);
    const safeYears = clampNumber(years, 1, 50);
    const safeInitial = Math.max(0, Number(initialPrincipal) || 0);
    const safeReturnPct = clampNumber(annualReturnPct, 0, 100);

    const months = safeYears * 12;
    const monthlyRate = safeReturnPct / 100 / 12;

    const fvInitial =
        monthlyRate === 0 ? safeInitial : safeInitial * Math.pow(1 + monthlyRate, months);
    const remainingTarget = Math.max(0, safeTarget - fvInitial);

    let monthlyRequired = 0;
    if (remainingTarget > 0) {
        if (monthlyRate === 0) {
            monthlyRequired = remainingTarget / months;
        } else {
            monthlyRequired =
                (remainingTarget * monthlyRate) /
                ((Math.pow(1 + monthlyRate, months) - 1) * (1 + monthlyRate));
        }
    }

    const dailyRequired = monthlyRequired / 30;
    const totalPrincipalNeeded = safeInitial + monthlyRequired * months;
    const compoundingContribution = Math.max(0, safeTarget - totalPrincipalNeeded);

    return {
        targetAmount: roundIDR(safeTarget),
        years: safeYears,
        annualReturnPct: safeReturnPct,
        monthlyRequired: roundIDR(monthlyRequired),
        dailyRequired: roundIDR(dailyRequired),
        totalPrincipalNeeded: roundIDR(totalPrincipalNeeded),
        compoundingContribution: roundIDR(compoundingContribution),
        compoundingSharePct:
            safeTarget > 0 ? Number(((compoundingContribution / safeTarget) * 100).toFixed(1)) : 0,
    };
}

/**
 * Modul B (FR-B3):
 * Daily Expense / Latte Factor Opportunity Cost Converter.
 */
export function calculateLatteFactor({
    dailyExpense = 35000,
    annualReturnPct = 11.5,
    horizons = [10, 20, 30],
    inflationPct = ENGINE_CONSTANTS.DEFAULT_INFLATION_PCT,
}: LatteFactorInput = {}): LatteFactorResult {
    const safeDaily = Math.max(0, Number(dailyExpense) || 0);
    const monthlyEquivalent = safeDaily * 30;

    const projections: LatteProjection[] = horizons.map((years) => {
        const sim = simulateForwardDCA({
            currentAge: 25,
            monthlyContribution: monthlyEquivalent,
            annualReturnPct,
            years,
            stepUpPct: 0,
            inflationPct,
        });

        return {
            years,
            totalPrincipal: sim.finalPrincipal,
            futureValue: sim.finalNominal,
            realValue: sim.finalReal,
            opportunityGain: sim.totalInterestEarned,
        };
    });

    return {
        dailyExpense: roundIDR(safeDaily),
        monthlyEquivalent: roundIDR(monthlyEquivalent),
        yearlyEquivalent: roundIDR(monthlyEquivalent * 12),
        projections,
    };
}

/**
 * Modul B (FR-B4):
 * Dynamic Reality Check Bar for target annual returns.
 */
export function evaluateRealityCheck(expectedAnnualReturnPct: number): RealityCheckResult {
    const rate = Number(expectedAnnualReturnPct) || 0;

    if (rate > ENGINE_CONSTANTS.REALISTIC_RETURN_CEILING_PCT) {
        return {
            expectedReturnPct: rate,
            zone: 'RED',
            statusLabel: 'Terlalu Tinggi / Rawan Jebakan',
            isUnrealisticAlert: true,
            barFillPct: 100,
            message:
                'Target keuntungan di atas 15% per tahun jauh melampaui rata-rata historis bursa saham Indonesia (10,5%–12,5%) dan sering kali berujung risiko rugi besar atau skema penipuan.',
        };
    }

    if (rate > ENGINE_CONSTANTS.CONSERVATIVE_RETURN_PCT) {
        return {
            expectedReturnPct: rate,
            zone: 'YELLOW',
            statusLabel: 'Tinggi (Butuh Mental Kuat)',
            isUnrealisticAlert: false,
            barFillPct: Math.min(85, Math.max(60, (rate / 20) * 100)),
            message:
                'Berada di batas atas rata-rata pasar saham jangka panjang. Nilainya bisa naik-turun tajam dalam jangka pendek.',
        };
    }

    return {
        expectedReturnPct: rate,
        zone: 'GREEN',
        statusLabel: 'Wajar & Realistis',
        isUnrealisticAlert: false,
        barFillPct: Math.max(15, (rate / 20) * 100),
        message:
            'Target imbal hasil ini sejalan dengan catatan sejarah 20 tahun instrumen investasi resmi di Indonesia.',
    };
}

/**
 * Modul C (FR-C1):
 * Compare Productive Asset compounding vs Consumptive Liability depreciation.
 */
export function simulateAssetVsLiability({
    initialCost = 20000000,
    depreciationPct = 20,
    assetReturnPct = 11.5,
    years = 5,
}: AssetVsLiabilityInput = {}): AssetVsLiabilityResult {
    const safeCost = Math.max(0, Number(initialCost) || 0);
    const safeDep = clampNumber(depreciationPct, 0, 95) / 100;
    const safeReturn = clampNumber(assetReturnPct, 0, 100) / 100;
    const safeYears = clampNumber(years, 1, 30);

    const labels: string[] = ['Thn 0'];
    const assetSeries: number[] = [roundIDR(safeCost)];
    const liabilitySeries: number[] = [roundIDR(safeCost)];

    for (let year = 1; year <= safeYears; year++) {
        labels.push(`Thn ${year}`);
        assetSeries.push(roundIDR(safeCost * Math.pow(1 + safeReturn, year)));
        liabilitySeries.push(roundIDR(safeCost * Math.pow(1 - safeDep, year)));
    }

    const finalAssetValue = assetSeries[assetSeries.length - 1];
    const finalLiabilityValue = liabilitySeries[liabilitySeries.length - 1];

    return {
        labels,
        assetSeries,
        liabilitySeries,
        initialCost: roundIDR(safeCost),
        finalAssetValue,
        finalLiabilityValue,
        wealthGap: finalAssetValue - finalLiabilityValue,
    };
}

/**
 * Modul C (FR-C2):
 * Benjamin Graham Margin of Safety & Risk-to-Reward Calculator.
 */
export function calculateMarginOfSafety({
    fairValue = 4500,
    buyPrice = 3150,
    downsideFloorPrice = null,
}: MarginOfSafetyInput = {}): MarginOfSafetyResult {
    const safeFair = Number(fairValue) || 0;
    const safeBuy = Number(buyPrice) || 0;

    if (safeFair <= 0 || safeBuy <= 0) {
        return {
            isValid: false,
            marginOfSafetyPct: 0,
            upsidePotentialPct: 0,
            downsideRiskAmount: 0,
            upsideRewardAmount: 0,
            riskToRewardRatio: null,
            rewardToRiskRatio: null,
            status: 'INVALID_INPUT',
            statusLabel: 'Masukkan Nilai Wajar dan Harga Beli di atas Rp0',
        };
    }

    const marginOfSafetyPct = Number((((safeFair - safeBuy) / safeFair) * 100).toFixed(2));
    const upsideRewardAmount = Math.max(0, safeFair - safeBuy);
    const upsidePotentialPct = Number((((safeFair - safeBuy) / safeBuy) * 100).toFixed(2));

    const effectiveFloor =
        downsideFloorPrice !== null && Number(downsideFloorPrice) > 0
            ? Math.min(safeBuy, Number(downsideFloorPrice))
            : safeBuy * 0.5;
    const downsideRiskAmount = Math.max(0, safeBuy - effectiveFloor);

    const riskToRewardRatio =
        upsideRewardAmount > 0 ? Number((downsideRiskAmount / upsideRewardAmount).toFixed(2)) : null;
    const rewardToRiskRatio =
        downsideRiskAmount > 0 ? Number((upsideRewardAmount / downsideRiskAmount).toFixed(2)) : null;

    let status: MarginOfSafetyResult['status'] = 'OVERVALUED';
    let statusLabel = 'Kemahalan — Harga pasar lebih mahal dari nilai wajarnya';

    if (marginOfSafetyPct >= 30) {
        status = 'SAFE_MOS';
        statusLabel = 'Murah & Aman — Ada diskon pelindung minimal 30% dari nilai wajar';
    } else if (marginOfSafetyPct > 0) {
        status = 'THIN_MOS';
        statusLabel = 'Sedikit Murah — Diskon masih tipis (di bawah 30%)';
    }

    return {
        isValid: true,
        fairValue: roundIDR(safeFair),
        buyPrice: roundIDR(safeBuy),
        downsideFloorPrice: roundIDR(effectiveFloor),
        marginOfSafetyPct,
        upsidePotentialPct,
        downsideRiskAmount: roundIDR(downsideRiskAmount),
        upsideRewardAmount: roundIDR(upsideRewardAmount),
        riskToRewardRatio,
        rewardToRiskRatio,
        status,
        statusLabel,
    };
}

/**
 * Modul C (FR-C3):
 * Red-Flag Detector for unrealistic / Ponzi investment offers.
 */
export function detectInvestmentRedFlag({
    returnPct = 5,
    period = 'monthly',
    isGuaranteed = true,
}: RedFlagInput = {}): RedFlagResult {
    const rawPct = Math.max(0, Number(returnPct) || 0);

    const periodMultipliersToMonthly: Record<OfferPeriod, number> = {
        daily: 30,
        weekly: 4.33,
        monthly: 1,
        yearly: 1 / 12,
    };

    const multiplier = periodMultipliersToMonthly[period] ?? 1;
    const equivalentMonthlyPct = Number((rawPct * multiplier).toFixed(2));
    const equivalentAnnualPct = Number((equivalentMonthlyPct * 12).toFixed(2));

    if (equivalentMonthlyPct > 1 && Boolean(isGuaranteed)) {
        return {
            equivalentMonthlyPct,
            equivalentAnnualPct,
            riskLevel: 'DANGER_PONZI',
            badgeLabel: 'Bahaya / Indikasi Skema Ponzi',
            isFlagged: true,
            explanation:
                'Imbal hasil di atas 1% per bulan (>12% per tahun) dengan klaim pasti/tanpa risiko tidak memiliki dasar ekonomi yang sah dan mengindikasikan skema Ponzi atau investasi ilegal.',
        };
    }

    if (equivalentAnnualPct > 20) {
        return {
            equivalentMonthlyPct,
            equivalentAnnualPct,
            riskLevel: 'HIGH_ANOMALY',
            badgeLabel: 'Anomali Imbal Hasil Ekstrem',
            isFlagged: true,
            explanation:
                'Potensi imbal hasil tahunan jauh melampaui CAGR historis pasar modal Indonesia (10,5%–12,5%). Wajib verifikasi legalitas OJK dan struktur risiko.',
        };
    }

    if (equivalentAnnualPct > 12) {
        return {
            equivalentMonthlyPct,
            equivalentAnnualPct,
            riskLevel: 'MODERATE_CAUTION',
            badgeLabel: 'Perlu Kehati-hatian & Verifikasi',
            isFlagged: false,
            explanation:
                'Imbal hasil di atas rata-rata historis IHSG. Pastikan tidak ada janji imbal hasil tetap dan pahami risiko penurunan nilai.',
        };
    }

    return {
        equivalentMonthlyPct,
        equivalentAnnualPct,
        riskLevel: 'REASONABLE',
        badgeLabel: 'Dalam Rentang Historis Wajar',
        isFlagged: false,
        explanation:
            'Proyeksi imbal hasil masih berada dalam rentang historis instrumen pasar uang, SBN, emas, atau reksa dana indeks.',
    };
}

/**
 * Modul D (FR-D1):
 * Compare Patient Compounder (30-50 years) vs Hasty Overtrader.
 */
export function comparePatientVsHasty({
    monthlyContribution = 1000000,
    years = 30,
    annualMarketReturnPct = 11.5,
    hastyRoundTripsPerMonth = 8,
    buyFeePct = ENGINE_CONSTANTS.BROKER_BUY_FEE_PCT,
    sellFeePct = ENGINE_CONSTANTS.BROKER_SELL_FEE_PCT,
    behavioralDragAnnualPct = 3.5,
}: PatientVsHastyInput = {}): PatientVsHastyResult {
    const safeYears = clampNumber(years, 10, 50);
    const safeMonthly = Math.max(0, Number(monthlyContribution) || 0);
    const safeReturn = clampNumber(annualMarketReturnPct, 1, 30);
    const safeRoundTrips = clampNumber(hastyRoundTripsPerMonth, 1, 60);
    const buyFeeRate = Math.max(0, Number(buyFeePct) || 0) / 100;
    const sellFeeRate = Math.max(0, Number(sellFeePct) || 0) / 100;
    const roundTripFeeRate = buyFeeRate + sellFeeRate;

    const patientMonthlyRate = safeReturn / 100 / 12;
    const hastyMonthlyMarketRate =
        Math.max(-50, safeReturn - clampNumber(behavioralDragAnnualPct, 0, 20)) / 100 / 12;

    let patientBalance = 0;
    let patientFeesPaid = 0;
    let hastyBalance = 0;
    let hastyFeesPaid = 0;
    let totalPrincipal = 0;

    const labels: string[] = ['Thn 0'];
    const principalSeries: number[] = [0];
    const patientSeries: number[] = [0];
    const hastySeries: number[] = [0];

    for (let year = 1; year <= safeYears; year++) {
        for (let month = 1; month <= 12; month++) {
            totalPrincipal += safeMonthly;

            const patientBuyFee = safeMonthly * buyFeeRate;
            patientFeesPaid += patientBuyFee;
            patientBalance =
                (patientBalance + (safeMonthly - patientBuyFee)) * (1 + patientMonthlyRate);

            const hastyEntryFee = safeMonthly * buyFeeRate;
            hastyFeesPaid += hastyEntryFee;
            hastyBalance = (hastyBalance + (safeMonthly - hastyEntryFee)) * (1 + hastyMonthlyMarketRate);

            const monthlyChurnFactor = Math.pow(1 - roundTripFeeRate, safeRoundTrips);
            const feeLossThisMonth = hastyBalance * (1 - monthlyChurnFactor);
            hastyFeesPaid += feeLossThisMonth;
            hastyBalance *= monthlyChurnFactor;
        }

        labels.push(`Thn ${year}`);
        principalSeries.push(roundIDR(totalPrincipal));
        patientSeries.push(roundIDR(patientBalance));
        hastySeries.push(roundIDR(hastyBalance));
    }

    const finalPatientValue = patientSeries[patientSeries.length - 1];
    const finalHastyValue = hastySeries[hastySeries.length - 1];

    return {
        years: safeYears,
        labels,
        principalSeries,
        patientSeries,
        hastySeries,
        totalPrincipal: roundIDR(totalPrincipal),
        finalPatientValue,
        finalHastyValue,
        patientFeesPaid: roundIDR(patientFeesPaid),
        hastyFeesPaid: roundIDR(hastyFeesPaid),
        wealthAdvantage: finalPatientValue - finalHastyValue,
    };
}

/**
 * Modul D (FR-D2):
 * Historical IHSG Crisis Time Machine.
 */
export function simulateCrisisRecovery({
    labels = ['Awal', 'Koreksi', 'Pulih'],
    indexPoints = [100, 50, 110],
    initialPortfolio = 10000000,
    dcaPerCheckpoint = 2000000,
}: CrisisRecoveryInput = {}): CrisisRecoveryResult {
    if (!Array.isArray(indexPoints) || indexPoints.length === 0) {
        return {
            labels: [],
            disciplinedSeries: [],
            panicSellerSeries: [],
            totalInvested: 0,
            finalDisciplinedValue: 0,
            finalPanicValue: 0,
            recoveryAdvantage: 0,
        };
    }

    const safeInitial = Math.max(0, Number(initialPortfolio) || 0);
    const safeDca = Math.max(0, Number(dcaPerCheckpoint) || 0);

    const baseIndex = Number(indexPoints[0]) || 100;
    const minIndex = Math.min(...indexPoints.map((pt) => Number(pt) || baseIndex));
    const troughStep = indexPoints.findIndex((pt) => Number(pt) === minIndex);

    let units = safeInitial / (baseIndex / 100);
    let totalInvested = safeInitial;

    const disciplinedSeries: number[] = [];
    const panicSellerSeries: number[] = [];
    let panicLockedCash: number | null = null;

    indexPoints.forEach((rawPoint, idx) => {
        const indexLevel = (Number(rawPoint) || baseIndex) / 100;

        if (idx > 0) {
            units += safeDca / indexLevel;
            totalInvested += safeDca;
        }

        const disciplinedValue = units * indexLevel;
        disciplinedSeries.push(roundIDR(disciplinedValue));

        if (idx < troughStep) {
            panicSellerSeries.push(roundIDR(safeInitial * (indexLevel / (baseIndex / 100))));
        } else {
            if (panicLockedCash === null) {
                panicLockedCash = safeInitial * (minIndex / baseIndex);
            }
            panicSellerSeries.push(roundIDR(panicLockedCash));
        }
    });

    const finalDisciplinedValue = disciplinedSeries[disciplinedSeries.length - 1];
    const finalPanicValue = panicSellerSeries[panicSellerSeries.length - 1];

    return {
        labels,
        disciplinedSeries,
        panicSellerSeries,
        totalInvested: roundIDR(totalInvested),
        finalDisciplinedValue,
        finalPanicValue,
        recoveryAdvantage: finalDisciplinedValue - finalPanicValue,
    };
}

/**
 * Modul E (FR-E2):
 * Pure literacy quiz scorer.
 */
export function scoreLiteracyQuiz(
    questions: QuizQuestion[] = [],
    selectedAnswers: Record<string, number> = {},
): QuizEvaluationResult {
    const safeQuestions = Array.isArray(questions) ? questions : [];
    const totalQuestions = safeQuestions.length;

    if (totalQuestions === 0) {
        return {
            totalQuestions: 0,
            correctCount: 0,
            scorePct: 0,
            masteryLabel: 'Belum Ada Soal',
        };
    }

    let correctCount = 0;
    safeQuestions.forEach((q) => {
        if (Number(selectedAnswers[q.id]) === Number(q.correct_index)) {
            correctCount += 1;
        }
    });

    const scorePct = Math.round((correctCount / totalQuestions) * 100);
    let masteryLabel = 'Rentan Bias FOMO — Perlu Kalibrasi';
    if (scorePct >= 80) {
        masteryLabel = 'Investor Sadar Valuasi & Disiplin';
    } else if (scorePct >= 60) {
        masteryLabel = 'Pemahaman Fundamental Berkembang';
    }

    return {
        totalQuestions,
        correctCount,
        scorePct,
        masteryLabel,
    };
}

/**
 * Chart.js lifecycle registry keyed by canvas element.
 */
const chartRegistry = new WeakMap<HTMLCanvasElement, ChartInstance>();

export function renderChartSafely<TType extends ChartType = ChartType>(
    canvas: HTMLCanvasElement | null,
    ChartConstructor: typeof ChartInstance,
    config: ChartConfiguration<TType, number[], string>,
): ChartInstance | null {
    if (!canvas || !ChartConstructor) {
        return null;
    }

    const existing = chartRegistry.get(canvas);
    if (existing) {
        existing.destroy();
        chartRegistry.delete(canvas);
    }

    const instance = new ChartConstructor(canvas, config as ChartConfiguration);
    chartRegistry.set(canvas, instance);

    return instance;
}

export function destroyChartForCanvas(canvas: HTMLCanvasElement | null): void {
    if (!canvas) {
        return;
    }

    const existing = chartRegistry.get(canvas);
    if (existing) {
        existing.destroy();
        chartRegistry.delete(canvas);
    }
}
