import { useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import HeroSection from '../Components/HeroSection';
import ProfilerModule from '../Components/ProfilerModule';
import CompoundingModule from '../Components/CompoundingModule';
import type { AssetBenchmarks, AssetClass, ProfileSyncPayload, SimulatorTab } from '../types';

interface HomeProps {
    assetClasses: AssetClass[];
    assetBenchmarks: AssetBenchmarks;
}

export default function Home({ assetClasses, assetBenchmarks }: HomeProps) {
    const [activeTab, setActiveTab] = useState<SimulatorTab>('profiler');
    const [profileSync, setProfileSync] = useState<ProfileSyncPayload>({
        age: 26,
        monthlyBudget: 1500000,
        expectedReturnPct: assetBenchmarks?.equity ?? 11.5,
        years: 30,
    });

    function handleSelectTab(tab: SimulatorTab, shouldScroll = false) {
        setActiveTab(tab);
        if (shouldScroll) {
            setTimeout(() => {
                document.getElementById('simulator-workspace')?.scrollIntoView({ behavior: 'smooth' });
            }, 0);
        }
    }

    function handleApplyProfile(nextProfile: ProfileSyncPayload) {
        setProfileSync(nextProfile);
        setActiveTab('compounding');
    }

    return (
        <AppLayout>
            <Head title="Bagi Pos Uang & Hitung Hasil Nabung" />

            <div className="space-y-8">
                <HeroSection assetClasses={assetClasses} onSelectTab={handleSelectTab} />

                <div id="simulator-workspace" className="scroll-mt-6 space-y-6">
                    <div className="border-b border-gray-200">
                        <nav className="-mb-px flex flex-wrap gap-6">
                            <button
                                type="button"
                                onClick={() => setActiveTab('profiler')}
                                className={`border-b-2 px-1 py-3 text-sm font-medium transition ${
                                    activeTab === 'profiler'
                                        ? 'border-emerald-600 text-emerald-700'
                                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                }`}
                            >
                                01. Modul A &mdash; Bagi Pos Uang
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('compounding')}
                                className={`border-b-2 px-1 py-3 text-sm font-medium transition ${
                                    activeTab === 'compounding'
                                        ? 'border-emerald-600 text-emerald-700'
                                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                }`}
                            >
                                02. Modul B &mdash; Hitung Hasil Nabung
                            </button>
                        </nav>
                    </div>

                    {activeTab === 'profiler' && (
                        <ProfilerModule assetBenchmarks={assetBenchmarks} onApplyProfile={handleApplyProfile} />
                    )}

                    {activeTab === 'compounding' && <CompoundingModule profileSync={profileSync} />}
                </div>
            </div>
        </AppLayout>
    );
}
