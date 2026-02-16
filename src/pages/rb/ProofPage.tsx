import { useState, useEffect } from 'react';
import BuildLayout from '../../components/BuildLayout';
import { getTestChecklist, setTestChecklist, allTestsPassed, TEST_CHECKLIST_TOTAL } from '../../utils/testChecklist';
import { getProofArtifacts, setProofArtifact, allArtifactsProvided, isValidUrl, ARTIFACT_KEYS } from '../../utils/proofArtifacts';

export default function ProofPage() {
    const [checklist, _setChecklist] = useState(() => getTestChecklist());
    const [artifacts, _setArtifacts] = useState(() => getProofArtifacts());
    const [isShipped, setIsShipped] = useState(false);
    const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

    const steps = [1, 2, 3, 4, 5, 6, 7, 8];
    const allStepsComplete = steps.every(s => localStorage.getItem(`rb_step_${s}_artifact`));

    useEffect(() => {
        const testsDone = allTestsPassed();
        const artifactsDone = allArtifactsProvided();
        setIsShipped(allStepsComplete && testsDone && artifactsDone);
    }, [checklist, artifacts, allStepsComplete]);

    const handleCheckToggle = (index: number) => {
        const newChecklist = [...checklist];
        newChecklist[index] = !newChecklist[index];
        setTestChecklist(newChecklist);
        _setChecklist(newChecklist);
    };

    const handleArtifactChange = (key: keyof typeof ARTIFACT_KEYS, value: string) => {
        setProofArtifact(ARTIFACT_KEYS[key], value);
        _setArtifacts(getProofArtifacts());
    };

    const handleCopyFinal = () => {
        const submissionText = `
------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${artifacts[ARTIFACT_KEYS.lovable]}
GitHub Repository: ${artifacts[ARTIFACT_KEYS.github]}
Live Deployment: ${artifacts[ARTIFACT_KEYS.deployed]}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------
`.trim();

        navigator.clipboard.writeText(submissionText);
        setCopyStatus('copied');
        setTimeout(() => setCopyStatus('idle'), 2000);
    };

    const checklistItems = [
        "All form sections save to localStorage",
        "Live preview updates in real-time",
        "Template switching preserves data",
        "Color theme persists after refresh",
        "ATS score calculates correctly",
        "Score updates live on edit",
        "Export buttons work (copy/download)",
        "Empty states handled gracefully",
        "Mobile responsive layout works",
        "No console errors on any page"
    ];

    return (
        <BuildLayout step={9} title="/rb/proof">
            <div className="flex flex-col gap-10 pb-20">
                {/* 1. Shipped Success Banner */}
                {isShipped && (
                    <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-xl text-center animate-in fade-in slide-in-from-top-4 duration-700">
                        <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-200">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-emerald-900 mb-2">Project 3 Shipped Successfully.</h2>
                        <p className="text-emerald-600 font-medium">Your AI Resume Builder is complete and ready for submission.</p>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Left Column: Progress Counters */}
                    <div className="space-y-10">
                        {/* Step Status */}
                        <section className="p-8 bg-white rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">01. Build Track Progress</h2>
                                <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">
                                    {steps.filter(s => localStorage.getItem(`rb_step_${s}_artifact`)).length}/8 Steps
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {steps.map((s) => {
                                    const isDone = localStorage.getItem(`rb_step_${s}_artifact`);
                                    return (
                                        <div key={s} className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${isDone ? 'bg-white border-gray-100' : 'bg-gray-50 border-transparent opacity-60'}`}>
                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${isDone ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                                {isDone ? '✓' : s}
                                            </div>
                                            <span className={`text-xs font-bold ${isDone ? 'text-gray-900' : 'text-gray-400'}`}>Step 0{s}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Checklist Section */}
                        <section className="p-8 bg-white rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">02. Verification Checklist</h2>
                                <span className="text-[10px] font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">
                                    {checklist.filter(Boolean).length}/{TEST_CHECKLIST_TOTAL} Tests
                                </span>
                            </div>
                            <div className="space-y-2">
                                {checklistItems.map((item, i) => (
                                    <label key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group">
                                        <input
                                            type="checkbox"
                                            checked={checklist[i]}
                                            onChange={() => handleCheckToggle(i)}
                                            className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                                        />
                                        <span className={`text-xs font-medium transition-colors ${checklist[i] ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-600'}`}>
                                            {item}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Artifact Collection */}
                    <div className="space-y-10">
                        <section className="p-8 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
                            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">03. Artifact Collection</h2>

                            <div className="space-y-8 flex-1">
                                {[
                                    { id: 'lovable', label: 'Lovable Project Link', placeholder: 'https://lovable.dev/projects/...' },
                                    { id: 'github', label: 'GitHub Repository Link', placeholder: 'https://github.com/your-username/repo...' },
                                    { id: 'deployed', label: 'Live Deployment URL', placeholder: 'https://your-project.vercel.app/...' },
                                ].map((field) => (
                                    <div key={field.id}>
                                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                                            {field.label}
                                        </label>
                                        <input
                                            type="url"
                                            value={artifacts[ARTIFACT_KEYS[field.id as keyof typeof ARTIFACT_KEYS]]}
                                            onChange={(e) => handleArtifactChange(field.id as keyof typeof ARTIFACT_KEYS, e.target.value)}
                                            placeholder={field.placeholder}
                                            className={`w-full p-4 bg-gray-50 border rounded-xl text-sm transition-all outline-none focus:bg-white focus:ring-4 ${artifacts[ARTIFACT_KEYS[field.id as keyof typeof ARTIFACT_KEYS]] && !isValidUrl(artifacts[ARTIFACT_KEYS[field.id as keyof typeof ARTIFACT_KEYS]])
                                                    ? 'border-red-200 focus:ring-red-50'
                                                    : 'border-gray-100 focus:border-black focus:ring-gray-50'
                                                }`}
                                        />
                                        {artifacts[ARTIFACT_KEYS[field.id as keyof typeof ARTIFACT_KEYS]] && !isValidUrl(artifacts[ARTIFACT_KEYS[field.id as keyof typeof ARTIFACT_KEYS]]) && (
                                            <p className="text-[10px] text-red-500 mt-2 font-bold">Please enter a valid URL (https://...)</p>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 space-y-4">
                                <button
                                    onClick={handleCopyFinal}
                                    disabled={!isShipped}
                                    className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest transition-all ${isShipped
                                            ? 'bg-black text-white hover:bg-gray-800 hover:scale-[1.02] active:scale-[0.98] shadow-xl'
                                            : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                                        }`}
                                >
                                    {copyStatus === 'copied' ? 'Copied Successfully' : 'Copy Final Submission'}
                                </button>

                                {!isShipped && (
                                    <div className="flex flex-col gap-1">
                                        {!allStepsComplete && <p className="text-[10px] text-amber-600 font-bold text-center">• Complete all 8 build steps</p>}
                                        {checklist.filter(Boolean).length < TEST_CHECKLIST_TOTAL && <p className="text-[10px] text-amber-600 font-bold text-center">• Verify all 10 checklist items</p>}
                                        {!allArtifactsProvided() && <p className="text-[10px] text-amber-600 font-bold text-center">• Provide 3 valid artifact links</p>}
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </BuildLayout>
    );
}
