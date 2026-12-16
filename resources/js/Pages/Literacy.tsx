import { Head } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import LiteracyQuizSection from '../Components/LiteracyQuizSection';
import PojkDisclaimer from '../Components/PojkDisclaimer';
import WisdomLibrarySection from '../Components/WisdomLibrarySection';
import type { ClassicBook, LiteracyQuizQuestion } from '../types';

interface LiteracyProps {
    classicBooks: ClassicBook[];
    quizQuestions: LiteracyQuizQuestion[];
}

export default function Literacy({ classicBooks, quizQuestions }: LiteracyProps) {
    return (
        <AppLayout>
            <Head title="Literasi & Kuis Evaluasi" />

            <div className="space-y-12">
                <LiteracyQuizSection quizQuestions={quizQuestions} />

                <WisdomLibrarySection classicBooks={classicBooks} />

                <PojkDisclaimer compact />
            </div>
        </AppLayout>
    );
}
