import test from 'node:test';
import assert from 'node:assert/strict';
import {
    calculateAssetAllocation,
    simulateForwardDCA,
    calculateReverseGoal,
    calculateLatteFactor,
    evaluateRealityCheck,
    simulateAssetVsLiability,
    calculateMarginOfSafety,
    detectInvestmentRedFlag,
    comparePatientVsHasty,
    simulateCrisisRecovery,
    scoreLiteracyQuiz,
} from '../../resources/js/financial-engine.ts';

test('calculateAssetAllocation respects age stages, sandwich safety belt, and catch-up mode', () => {
    const genZ = calculateAssetAllocation({ age: 20, monthlyBudget: 1000000, burdenCategory: 0 });
    assert.equal(genZ.catchUpMode, false);
    assert.deepEqual(genZ.allocation, { cashPct: 5, fixedPct: 20, equityPct: 75 });
    assert.equal(
        genZ.allocation.cashPct + genZ.allocation.fixedPct + genZ.allocation.equityPct,
        100,
    );
    assert.match(genZ.disclaimer, /POJK/i);

    const sandwich = calculateAssetAllocation({
        age: 34,
        monthlyBudget: 4000000,
        burdenCategory: 2,
    });
    assert.equal(sandwich.strategyMode, 'SANDWICH_SHIELD');
    assert.ok(sandwich.allocation.cashPct >= 20 && sandwich.allocation.cashPct <= 25);
    assert.ok(sandwich.allocation.fixedPct >= 40 && sandwich.allocation.fixedPct <= 50);
    assert.ok(sandwich.allocation.equityPct >= 30 && sandwich.allocation.equityPct <= 35);
    assert.equal(
        sandwich.allocation.cashPct + sandwich.allocation.fixedPct + sandwich.allocation.equityPct,
        100,
    );

    const lateStarter = calculateAssetAllocation({
        age: 45,
        monthlyBudget: 5000000,
        burdenCategory: 1,
    });
    assert.equal(lateStarter.catchUpMode, true);
    assert.equal(lateStarter.strategyMode, 'CATCH_UP_PRESERVATION');
    assert.equal(lateStarter.allocation.cashPct + lateStarter.allocation.fixedPct, 70);
    assert.equal(lateStarter.allocation.equityPct, 30);
});

test('simulateForwardDCA produces 3 curves and step-up increases wealth', () => {
    const flat = simulateForwardDCA({
        currentAge: 25,
        monthlyContribution: 1000000,
        annualReturnPct: 11.5,
        years: 20,
        stepUpPct: 0,
        targetFutureValue: 500000000,
    });

    const stepUp = simulateForwardDCA({
        currentAge: 25,
        monthlyContribution: 1000000,
        annualReturnPct: 11.5,
        years: 20,
        stepUpPct: 10,
        targetFutureValue: 500000000,
    });

    assert.equal(flat.labels.length, 21);
    assert.equal(flat.principalSeries.length, 21);
    assert.equal(flat.nominalSeries.length, 21);
    assert.equal(flat.realSeries.length, 21);

    assert.ok(flat.finalNominal > flat.finalPrincipal);
    assert.ok(flat.finalReal < flat.finalNominal);
    assert.ok(stepUp.finalNominal > flat.finalNominal);
    assert.ok(flat.estimatedFreedomAge !== null);
});

test('calculateReverseGoal is consistent with simulateForwardDCA and handles 0% return', () => {
    const goal = calculateReverseGoal({
        targetAmount: 1000000000,
        annualReturnPct: 10,
        years: 20,
    });

    const verification = simulateForwardDCA({
        currentAge: 25,
        monthlyContribution: goal.monthlyRequired,
        annualReturnPct: 10,
        years: 20,
        stepUpPct: 0,
    });

    const diffRatio = Math.abs(verification.finalNominal - 1000000000) / 1000000000;
    assert.ok(diffRatio < 0.001, `Expected diffRatio < 0.001, got ${diffRatio}`);

    const zeroRateGoal = calculateReverseGoal({
        targetAmount: 120000000,
        annualReturnPct: 0,
        years: 10,
    });
    assert.equal(zeroRateGoal.monthlyRequired, 1000000);
});

test('calculateLatteFactor computes 10, 20, 30 year opportunity costs', () => {
    const latte = calculateLatteFactor({ dailyExpense: 35000, annualReturnPct: 11.5 });
    assert.equal(latte.monthlyEquivalent, 1050000);
    assert.equal(latte.projections.length, 3);
    assert.deepEqual(
        latte.projections.map((p) => p.years),
        [10, 20, 30],
    );
    assert.ok(latte.projections[2].futureValue > latte.projections[0].futureValue);
});

test('evaluateRealityCheck triggers alert above 15% p.a.', () => {
    assert.equal(evaluateRealityCheck(11).zone, 'GREEN');
    assert.equal(evaluateRealityCheck(14).zone, 'YELLOW');
    const red = evaluateRealityCheck(18);
    assert.equal(red.zone, 'RED');
    assert.equal(red.isUnrealisticAlert, true);
});

test('simulateAssetVsLiability demonstrates wealth gap over 5 years', () => {
    const result = simulateAssetVsLiability({
        initialCost: 20000000,
        depreciationPct: 20,
        assetReturnPct: 11.5,
        years: 5,
    });
    assert.ok(result.finalAssetValue > 20000000);
    assert.ok(result.finalLiabilityValue < 20000000);
    assert.ok(result.wealthGap > 20000000);
});

test('calculateMarginOfSafety uses Graham formula and guards invalid inputs', () => {
    const valueCompounder = calculateMarginOfSafety({
        fairValue: 4500,
        buyPrice: 3150,
        downsideFloorPrice: 2500,
    });
    assert.equal(valueCompounder.isValid, true);
    assert.equal(valueCompounder.marginOfSafetyPct, 30);
    assert.equal(valueCompounder.status, 'SAFE_MOS');

    const fcaTrap = calculateMarginOfSafety({
        fairValue: 50,
        buyPrice: 1250,
    });
    assert.equal(fcaTrap.status, 'OVERVALUED');
    assert.ok(fcaTrap.marginOfSafetyPct < 0);

    const invalid = calculateMarginOfSafety({ fairValue: 0, buyPrice: 1000 });
    assert.equal(invalid.isValid, false);
});

test('detectInvestmentRedFlag flags >1% monthly guaranteed return as Ponzi', () => {
    const ponzi = detectInvestmentRedFlag({
        returnPct: 2,
        period: 'monthly',
        isGuaranteed: true,
    });
    assert.equal(ponzi.riskLevel, 'DANGER_PONZI');
    assert.equal(ponzi.isFlagged, true);

    const reasonable = detectInvestmentRedFlag({
        returnPct: 6.4,
        period: 'yearly',
        isGuaranteed: false,
    });
    assert.equal(reasonable.riskLevel, 'REASONABLE');
    assert.equal(reasonable.isFlagged, false);
});

test('comparePatientVsHasty proves long-term fee and behavioral erosion over 30 years', () => {
    const comp = comparePatientVsHasty({
        monthlyContribution: 1000000,
        years: 30,
        annualMarketReturnPct: 11.5,
        hastyRoundTripsPerMonth: 8,
    });

    assert.ok(comp.finalPatientValue > comp.finalHastyValue);
    assert.ok(comp.hastyFeesPaid > comp.patientFeesPaid);
    assert.ok(comp.wealthAdvantage > 0);
});

test('simulateCrisisRecovery shows disciplined DCA beats panic selling', () => {
    const recovery = simulateCrisisRecovery({
        labels: ['Jan 08', 'Jun 08', 'Okt 08', 'Mar 09', 'Des 09', 'Okt 10'],
        indexPoints: [100, 86, 42, 52, 92, 130],
        initialPortfolio: 10000000,
        dcaPerCheckpoint: 2000000,
    });

    assert.ok(recovery.finalDisciplinedValue > recovery.finalPanicValue);
    assert.ok(recovery.recoveryAdvantage > 0);
});

test('scoreLiteracyQuiz accurately scores Pre-Test and Post-Test answers', () => {
    const sampleQuestions = [
        { id: 'q1', correct_index: 1 },
        { id: 'q2', correct_index: 0 },
        { id: 'q3', correct_index: 2 },
        { id: 'q4', correct_index: 1 },
    ];

    const low = scoreLiteracyQuiz(sampleQuestions, { q1: 1, q2: 2 });
    assert.equal(low.correctCount, 1);
    assert.equal(low.scorePct, 25);

    const high = scoreLiteracyQuiz(sampleQuestions, { q1: 1, q2: 0, q3: 2, q4: 1 });
    assert.equal(high.correctCount, 4);
    assert.equal(high.scorePct, 100);
});
