import { useEffect, useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import { scoreLiteracyQuiz } from '../financial-engine';
import type { LiteracyQuizQuestion } from '../types';

type QuizStage = 'pre' | 'post';

const PRE_SCORE_KEY = 'sadaraset_pre_score';
const POST_SCORE_KEY = 'sadaraset_post_score';

interface LiteracyQuizSectionProps {
    quizQuestions: LiteracyQuizQuestion[];
}

function readSavedScore(key: string): number | null {
    if (typeof window === 'undefined' || !window.localStorage) {
        return null;
    }

    try {
        const raw = window.localStorage.getItem(key);
        if (raw === null) {
            return null;
        }
        const parsed = Number(raw);
        return Number.isFinite(parsed) ? parsed : null;
    } catch {
        return null;
    }
}

export default function LiteracyQuizSection({ quizQuestions }: LiteracyQuizSectionProps) {
    const [stage, setStage] = useState<QuizStage>('pre');
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [preScore, setPreScore] = useState<number | null>(() => readSavedScore(PRE_SCORE_KEY));
    const [postScore, setPostScore] = useState<number | null>(() => readSavedScore(POST_SCORE_KEY));

    const answeredCount = Object.keys(answers).length;
    const evaluation = useMemo(() => scoreLiteracyQuiz(quizQuestions, answers), [quizQuestions, answers]);
    const improvementDelta = preScore !== null && postScore !== null ? postScore - preScore : null;

    useEffect(() => {
        if (typeof window === 'undefined' || !window.localStorage) {
            return;
        }

        try {
            if (preScore !== null) {
                window.localStorage.setItem(PRE_SCORE_KEY, String(preScore));
            }
            if (postScore !== null) {
                window.localStorage.setItem(POST_SCORE_KEY, String(postScore));
            }
        } catch {
            // Ignore storage quota errors
        }
    }, [preScore, postScore]);

    function handleSwitchStage(nextStage: QuizStage) {
        setStage(nextStage);
        setAnswers({});
        setSubmitted(false);
    }

    function handleSubmit() {
        setSubmitted(true);
        if (stage === 'pre') {
            setPreScore(evaluation.scorePct);
        } else {
            setPostScore(evaluation.scorePct);
        }
    }

    return (
        <section className="space-y-5">
            <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    Cek Pemahaman &bull; Kuis 2 Menit
                </p>
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    Uji Seberapa Kebal Anda dari Jebakan FOMO &amp; Investasi Bodong
                </h1>
                <p className="text-sm text-slate-600">
                    Kerjakan Pre-Test sebelum mencoba simulator, lalu ulangi Post-Test sesudahnya untuk mengukur kenaikan pemahaman Anda.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-5 lg:col-span-4">
                    <div className="space-y-2">
                        <span className="block text-xs font-medium text-slate-700">Pilih Tahap Kuis</span>
                        <div className="grid grid-cols-2 gap-2 rounded-md border border-slate-200 bg-slate-50 p-1">
                            <button
                                type="button"
                                onClick={() => handleSwitchStage('pre')}
                                className={`rounded px-3 py-1.5 text-xs font-medium transition ${
                                    stage === 'pre'
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                Pre-Test
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSwitchStage('post')}
                                className={`rounded px-3 py-1.5 text-xs font-medium transition ${
                                    stage === 'post'
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                Post-Test
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5">
                            <p className="text-xs text-slate-500">Skor Awal (Pre-Test)</p>
                            <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">
                                {preScore !== null ? `${preScore}%` : 'Belum'}
                            </p>
                        </div>
                        <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5">
                            <p className="text-xs text-slate-500">Skor Akhir (Post-Test)</p>
                            <p className="mt-1 text-xl font-bold text-emerald-700 tabular-nums">
                                {postScore !== null ? `${postScore}%` : 'Belum'}
                            </p>
                        </div>
                    </div>

                    {improvementDelta !== null && (
                        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                            <p className="font-semibold">
                                {improvementDelta >= 0
                                    ? `Pemahaman Anda Naik +${improvementDelta}%`
                                    : `Perubahan Skor: ${improvementDelta}%`}
                            </p>
                            <p className="mt-1 opacity-90">
                                Semakin tinggi skornya, semakin siap Anda berinvestasi dengan tenang tanpa FOMO.
                            </p>
                        </div>
                    )}

                    <Link
                        href="/"
                        className="inline-flex w-full items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                    >
                        &larr; Kembali ke Menu Simulasi
                    </Link>
                </div>

                <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-5 lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">
                                {stage === 'pre'
                                    ? 'Kuis Awal (Sebelum Mencoba Simulasi)'
                                    : 'Kuis Akhir (Sesudah Mencoba Simulasi)'}
                            </h2>
                            <p className="text-xs text-slate-500">
                                Terjawab {answeredCount} dari {quizQuestions.length} pertanyaan
                            </p>
                        </div>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                            {stage === 'pre' ? 'Baseline' : 'Evaluasi Akhir'}
                        </span>
                    </div>

                    <div className="space-y-4">
                        {quizQuestions.map((q, idx) => (
                            <div key={q.id} className="space-y-2.5 rounded-md border border-slate-200 p-4">
                                <p className="text-xs font-semibold text-slate-900">
                                    {idx + 1}. {q.prompt}
                                </p>

                                <div className="space-y-1.5">
                                    {q.options.map((opt, optIdx) => {
                                        const isSelected = answers[q.id] === optIdx;
                                        const isCorrect = optIdx === q.correct_index;

                                        let optionClass = 'border-slate-200 hover:bg-slate-50';
                                        if (submitted && isCorrect) {
                                            optionClass = 'border-emerald-300 bg-emerald-50';
                                        } else if (submitted && isSelected && !isCorrect) {
                                            optionClass = 'border-red-300 bg-red-50';
                                        } else if (!submitted && isSelected) {
                                            optionClass = 'border-emerald-600 bg-emerald-50/60';
                                        }

                                        return (
                                            <label
                                                key={optIdx}
                                                className={`flex cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2 text-xs transition ${optionClass}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`${stage}_${q.id}`}
                                                    value={optIdx}
                                                    checked={isSelected}
                                                    disabled={submitted}
                                                    onChange={() =>
                                                        setAnswers((prev) => ({
                                                            ...prev,
                                                            [q.id]: optIdx,
                                                        }))
                                                    }
                                                    className="mt-0.5 accent-emerald-600"
                                                />
                                                <span className="leading-relaxed text-slate-700">{opt}</span>
                                            </label>
                                        );
                                    })}
                                </div>

                                {submitted && (
                                    <p className="rounded bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600">
                                        {q.explanation}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        {submitted ? (
                            <div className="text-xs">
                                <span className="text-slate-500">Hasil:</span>
                                <strong className="ml-1 text-slate-900 tabular-nums">
                                    {evaluation.correctCount}/{evaluation.totalQuestions} ({evaluation.scorePct}%)
                                </strong>
                                <span className="mx-2 text-slate-400">&bull;</span>
                                <span className="font-medium text-emerald-700">{evaluation.masteryLabel}</span>
                            </div>
                        ) : (
                            <span className="text-xs text-slate-500">
                                Pilih jawaban untuk seluruh {quizQuestions.length} pertanyaan lalu periksa.
                            </span>
                        )}

                        {submitted ? (
                            <button
                                type="button"
                                onClick={() => handleSwitchStage(stage === 'pre' ? 'post' : 'pre')}
                                className="rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                            >
                                {stage === 'pre' ? 'Lanjut ke Post-Test' : 'Ulangi Pre-Test'}
                            </button>
                        ) : (
                            <button
                                type="button"
                                disabled={answeredCount < quizQuestions.length}
                                onClick={handleSubmit}
                                className="rounded-md bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Lihat Hasil &amp; Simpan Skor
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
