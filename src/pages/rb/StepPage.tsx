import { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import BuildLayout from '../../components/BuildLayout';
import BuildPanel from '../../components/BuildPanel';

const STEP_DATA: Record<number, { title: string; content: string }> = {
    1: { title: '01 — Problem', content: 'Define the core problem your AI Resume Builder is solving.' },
    2: { title: '02 — Market', content: 'Analyze the market and identify your target audience.' },
    3: { title: '03 — Architecture', content: 'Design the high-level architecture of your application.' },
    4: { title: '04 — HLD', content: 'Create the High-Level Design (HLD).' },
    5: { title: '05 — LLD', content: 'Create the Low-Level Design (LLD).' },
    6: { title: '06 — Build', content: 'Start building the core features in Lovable.' },
    7: { title: '07 — Test', content: 'Test your application and fix any bugs.' },
    8: { title: '08 — Ship', content: 'Deploy your application and share the link.' },
};

export default function StepPage() {
    const { stepId } = useParams<{ stepId: string }>();
    const step = parseInt(stepId?.split('-')[0] || '1', 10);
    const data = STEP_DATA[step];
    const [, setRefresh] = useState(0);

    useEffect(() => {
        const handleArtifactChange = () => setRefresh((v) => v + 1);
        window.addEventListener('rb-artifact-change', handleArtifactChange);
        return () => window.removeEventListener('rb-artifact-change', handleArtifactChange);
    }, []);

    if (!data) return <Navigate to="/rb/01-problem" replace />;

    // Gating: check if previous step is completed
    if (step > 1) {
        const prevStepComplete = localStorage.getItem(`rb_step_${step - 1}_artifact`);
        if (!prevStepComplete) {
            return (
                <BuildLayout step={step} title="Step Locked">
                    <div className="p-8 text-center bg-white rounded-lg border border-gray-200">
                        <h2 className="text-xl font-bold mb-4">This step is locked</h2>
                        <p className="text-gray-600 mb-6">You must complete the previous step before moving on.</p>
                        <button
                            onClick={() => window.history.back()}
                            className="kn-btn kn-btn--primary"
                        >
                            Go Back
                        </button>
                    </div>
                </BuildLayout>
            );
        }
    }

    return (
        <BuildLayout
            step={step}
            title={data.title}
            panel={<BuildPanel step={step} onSuccess={() => setRefresh((v) => v + 1)} />}
        >
            <div className="p-6 bg-white rounded-lg border border-gray-200 min-h-[400px]">
                <h2 className="text-lg font-semibold mb-4">Instructions</h2>
                <p className="text-gray-700 mb-8">{data.content}</p>
            </div>
        </BuildLayout>
    );
}
