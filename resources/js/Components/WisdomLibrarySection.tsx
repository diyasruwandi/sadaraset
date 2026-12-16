import type { ClassicBook } from '../types';

interface WisdomLibrarySectionProps {
    classicBooks: ClassicBook[];
}

export default function WisdomLibrarySection({ classicBooks }: WisdomLibrarySectionProps) {
    return (
        <section className="space-y-4">
            <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    Pustaka Kebijaksanaan
                </p>
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    3 Pelajaran Utama dari Para Investor Terbaik Dunia
                </h2>
                <p className="text-sm text-slate-600">
                    Inti pemikiran Benjamin Graham, Warren Buffett, dan Morgan Housel yang disesuaikan untuk investor ritel Indonesia.
                </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
                {classicBooks.map((book) => (
                    <div
                        key={book.title}
                        className="flex flex-col justify-between space-y-4 rounded-lg border border-slate-200 bg-white p-5"
                    >
                        <div className="space-y-3">
                            <div className="space-y-1">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                    {book.author}
                                </p>
                                <h3 className="text-base font-bold text-slate-900">{book.title}</h3>
                            </div>
                            <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                                {book.core_concept}
                            </span>
                            <p className="text-xs leading-relaxed text-slate-600">{book.idx_application}</p>
                        </div>

                        <blockquote className="border-l-2 border-emerald-500 pl-3 text-xs italic text-slate-500">
                            &ldquo;{book.quote}&rdquo;
                        </blockquote>
                    </div>
                ))}
            </div>
        </section>
    );
}
