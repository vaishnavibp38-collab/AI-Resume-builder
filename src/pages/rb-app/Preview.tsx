import { useState } from 'react';

interface ResumeData {
    personal: { name: string; email: string; phone: string; location: string };
    summary: string;
    education: { school: string; degree: string; year: string }[];
    experience: { company: string; role: string; period: string; desc: string }[];
    projects: {
        title: string;
        desc: string;
        tech: string[];
        liveUrl?: string;
        githubUrl?: string;
    }[];
    skills: {
        technical: string[];
        soft: string[];
        tools: string[];
    };
    links: { github: string; linkedin: string };
}

type TemplateId = 'classic' | 'modern' | 'minimal';

export default function Preview() {
    const data: ResumeData = JSON.parse(localStorage.getItem('resumeBuilderData') || '{}');
    const template: TemplateId = (localStorage.getItem('resumeBuilderTemplate') as TemplateId) || 'classic';
    const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

    if (!data.personal) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-gray-400">
                <p>No resume data found. Please start building first.</p>
            </div>
        );
    }

    const isMinimal = template === 'minimal';
    const isModern = template === 'modern';
    const isClassic = template === 'classic';

    const isIncomplete = !data.personal.name || (data.experience.length === 0 && data.projects.length === 0);

    const copyAsText = () => {
        const sections = [
            `NAME: ${data.personal.name || 'N/A'}`,
            `CONTACT: ${data.personal.email || ''} | ${data.personal.phone || ''} | ${data.personal.location || ''}`,
            data.summary ? `SUMMARY:\n${data.summary}` : null,
            data.experience.length > 0 ? `EXPERIENCE:\n${data.experience.map(e => `${e.company} | ${e.role} | ${e.period}\n${e.desc}`).join('\n\n')}` : null,
            data.projects.length > 0 ? `PROJECTS:\n${data.projects.map(p => `${p.title} | ${p.tech.join(', ')}\n${p.desc}`).join('\n\n')}` : null,
            data.education.length > 0 ? `EDUCATION:\n${data.education.map(e => `${e.school} | ${e.degree} | ${e.year}`).join('\n')}` : null,
            `SKILLS:\n- Technical: ${data.skills.technical.join(', ')}\n- Soft: ${data.skills.soft.join(', ')}\n- Tools: ${data.skills.tools.join(', ')}`,
            `LINKS: GitHub: ${data.links.github || 'N/A'} | LinkedIn: ${data.links.linkedin || 'N/A'}`
        ].filter(Boolean).join('\n\n---\n\n');

        navigator.clipboard.writeText(sections);
        setCopyStatus('copied');
        setTimeout(() => setCopyStatus('idle'), 2000);
    };

    const handlePrint = () => window.print();

    const ACTION_VERBS = ['Built', 'Developed', 'Designed', 'Implemented', 'Led', 'Improved', 'Created', 'Optimized', 'Automated'];

    const calculateATSScore = () => {
        let score = 0;
        const suggestions: { text: string, points: number }[] = [];

        if (data.personal.name.trim()) score += 10;
        else suggestions.push({ text: "Add your full name", points: 10 });

        if (data.personal.email.trim()) score += 10;
        else suggestions.push({ text: "Add your email address", points: 10 });

        if (data.summary.trim().length > 50) score += 10;
        else suggestions.push({ text: "Write a longer professional summary (>50 chars)", points: 10 });

        if (data.experience.some(e => e.desc && e.desc.trim().length > 10)) score += 15;
        else suggestions.push({ text: "Add professional experience with descriptions", points: 15 });

        if (data.education.length > 0 && data.education.some(e => e.school)) score += 10;
        else suggestions.push({ text: "Add your education details", points: 10 });

        if (Object.values(data.skills).flat().length >= 5) score += 10;
        else suggestions.push({ text: "Add at least 5 skills", points: 10 });

        if (data.projects.length > 0 && data.projects.some(p => p.title)) score += 10;
        else suggestions.push({ text: "Add at least one project", points: 10 });

        if (data.personal.phone.trim()) score += 5;
        else suggestions.push({ text: "Add your phone number", points: 5 });

        if (data.links.linkedin.trim()) score += 5;
        else suggestions.push({ text: "Add your LinkedIn profile", points: 5 });

        if (data.links.github.trim()) score += 5;
        else suggestions.push({ text: "Add your GitHub profile", points: 5 });

        const hasActionVerbs = ACTION_VERBS.some(v =>
            data.summary.toLowerCase().includes(v.toLowerCase()) ||
            data.experience.some(e => e.desc.toLowerCase().includes(v.toLowerCase()))
        );
        if (hasActionVerbs) score += 10;
        else suggestions.push({ text: "Use action verbs in your summary or experience", points: 10 });

        return { score: Math.min(score, 100), suggestions };
    };

    const { score: atsScore, suggestions: atsSuggestions } = calculateATSScore();

    const getScoreColor = (s: number) => {
        if (s <= 40) return '#ef4444'; // Red
        if (s <= 70) return '#f59e0b'; // Amber
        return '#10b981'; // Green
    };

    const getScoreLabel = (s: number) => {
        if (s <= 40) return 'Needs Work';
        if (s <= 70) return 'Getting There';
        return 'Strong Resume';
    };

    const scoreColor = getScoreColor(atsScore);
    const scoreLabel = getScoreLabel(atsScore);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center overflow-auto print:bg-white print:p-0">
            {/* Export Toolbar (Hidden in Print) */}
            <div className="w-full max-w-[850px] mt-8 mb-4 px-4 flex flex-col gap-6 print:hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                    {/* ATS Score Card */}
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-6 col-span-2">
                        <div className="relative w-24 h-24 flex-shrink-0">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="48"
                                    cy="48"
                                    r="40"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="transparent"
                                    className="text-gray-100"
                                />
                                <circle
                                    cx="48"
                                    cy="48"
                                    r="40"
                                    stroke={scoreColor}
                                    strokeWidth="8"
                                    fill="transparent"
                                    strokeDasharray={2 * Math.PI * 40}
                                    strokeDashoffset={2 * Math.PI * 40 * (1 - atsScore / 100)}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000 ease-out"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-xl font-bold" style={{ color: scoreColor }}>{atsScore}</span>
                                <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Score</span>
                            </div>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-1">ATS Readiness</h4>
                            <p className="text-lg font-bold mb-2" style={{ color: scoreColor }}>{scoreLabel}</p>
                            <div className="space-y-1">
                                {atsSuggestions.slice(0, 2).map((s, i) => (
                                    <p key={i} className="text-[10px] text-gray-500 flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                                        {s.text} (+{s.points} points)
                                    </p>
                                ))}
                                {atsSuggestions.length > 2 && (
                                    <p className="text-[10px] text-gray-400 italic">+{atsSuggestions.length - 2} more suggestions...</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Export Actions */}
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Export Options</h4>
                        <div className="flex flex-col gap-2">
                            <button
                                onClick={copyAsText}
                                className={`text-[10px] font-bold uppercase tracking-widest py-3 border transition-all rounded w-full ${copyStatus === 'copied' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-white text-gray-600 border-gray-200 hover:border-accent hover:text-accent'}`}
                            >
                                {copyStatus === 'copied' ? '✓ Copied to Clipboard' : 'Copy as Plain Text'}
                            </button>
                            <button
                                onClick={handlePrint}
                                className="text-[10px] font-bold uppercase tracking-widest bg-black text-white py-3 hover:bg-gray-800 transition-all rounded shadow-sm w-full"
                            >
                                Print or Download PDF
                            </button>
                        </div>
                    </div>
                </div>

                {isIncomplete && (
                    <div className="bg-orange-50 border border-orange-100 p-3 rounded flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                        <p className="text-[10px] font-bold uppercase tracking-widest text-orange-600">
                            Essential Info Missing: Add your name and at least one project or experience entry.
                        </p>
                    </div>
                )}
            </div>

            {/* Resume Container */}
            <div className={`w-full max-w-[850px] min-h-[1100px] bg-white shadow-sm p-16 flex flex-col text-black leading-relaxed print:shadow-none print:p-0 print:w-full print:max-w-none ${isMinimal ? 'font-sans gap-8' : 'font-serif gap-6'}`}>

                {/* Custom Print Styles Injection */}
                <style dangerouslySetInnerHTML={{
                    __html: `
                    @media print {
                        @page { margin: 20mm; }
                        body { background: white !important; }
                        .print-no-break { break-inside: avoid; }
                    }
                `}} />

                {/* Header */}
                <header className={`border-black pb-8 ${isClassic ? 'text-center border-b-2 mb-4 text-center' : isModern ? 'text-left border-l-8 pl-6' : 'text-left mb-4'}`}>
                    <h1 className={`font-bold uppercase tracking-tighter ${isMinimal ? 'text-3xl mb-1' : 'text-4xl mb-2'}`}>
                        {data.personal.name || "YOUR NAME"}
                    </h1>
                    <div className={`flex flex-wrap gap-x-6 gap-y-1 text-xs font-bold uppercase tracking-[0.2em] text-gray-500 ${isClassic ? 'justify-center' : 'justify-start'}`}>
                        {data.personal.email && <span>{data.personal.email}</span>}
                        {data.personal.phone && <span>{data.personal.phone}</span>}
                        {data.personal.location && <span>{data.personal.location}</span>}
                    </div>
                </header>

                {/* Summary */}
                {data.summary && (
                    <section className="print-no-break">
                        <SectionHeader title="Profile" template={template} />
                        <p className={`text-gray-800 leading-relaxed ${isMinimal ? 'text-sm' : 'text-base italic'}`}>{data.summary}</p>
                    </section>
                )}

                {/* Experience */}
                {data.experience.length > 0 && (
                    <section>
                        <SectionHeader title="Experience" template={template} />
                        <div className="space-y-8">
                            {data.experience.filter(e => e.company || e.role).map((exp, i) => (
                                <div key={i} className={`print-no-break ${isMinimal ? 'grid grid-cols-[150px_1fr] gap-6' : ''}`}>
                                    {isMinimal && <div className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">{exp.period}</div>}
                                    <div>
                                        <div className="flex justify-between font-bold text-lg items-baseline mb-1">
                                            <span className="uppercase">{exp.company}</span>
                                            {!isMinimal && <span className="text-xs font-medium text-gray-500 italic">{exp.period}</span>}
                                        </div>
                                        <div className={`text-sm font-bold text-gray-700 italic ${isMinimal ? 'mb-1' : 'mb-3'}`}>{exp.role}</div>
                                        <p className={`text-gray-800 leading-normal ${isMinimal ? 'text-sm' : 'text-base'}`}>{exp.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects Categorized */}
                {data.projects.length > 0 && (
                    <section>
                        <SectionHeader title="Selected Projects" template={template} />
                        <div className="grid grid-cols-1 gap-8">
                            {data.projects.filter(p => p.title).map((proj, i) => (
                                <div key={i} className="print-no-break border border-gray-100 p-6 rounded-lg bg-gray-50/20">
                                    <div className="flex justify-between font-bold text-base items-baseline mb-3">
                                        <span className="uppercase tracking-tight underline underline-offset-4 decoration-1">{proj.title}</span>
                                        <div className="flex gap-3">
                                            {proj.liveUrl && (
                                                <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="text-black hover:opacity-70 transition-opacity" title="Live Site">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                                </a>
                                            )}
                                            {proj.githubUrl && (
                                                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors" title="Source Code">
                                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                    <p className={`text-gray-800 leading-normal mb-4 ${isMinimal ? 'text-sm' : 'text-base'}`}>{proj.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {proj.tech.map((t, idx) => (
                                            <span key={idx} className="bg-white px-2 py-0.5 border border-gray-200 text-[10px] uppercase font-bold text-gray-500 rounded-sm">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {data.education.length > 0 && (
                    <section className="print-no-break">
                        <SectionHeader title="Education" template={template} />
                        <div className="space-y-5">
                            {data.education.filter(e => e.school).map((edu, i) => (
                                <div key={i} className={`flex justify-between text-sm items-baseline font-bold uppercase ${isMinimal ? 'text-sm' : ''}`}>
                                    <span>{edu.school} — <span className="text-gray-500 font-medium italic normal-case">{edu.degree}</span></span>
                                    <span className={`text-gray-400 font-medium italic ${isMinimal ? 'text-xs' : 'text-xs'}`}>{edu.year}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills Grouped in Preview */}
                {Object.values(data.skills).some(cat => cat.length > 0) && (
                    <section className="print-no-break">
                        <SectionHeader title="Expertise" template={template} />
                        <div className="space-y-5">
                            {Object.entries(data.skills).map(([kind, list]) => list.length > 0 && (
                                <div key={kind} className="flex gap-6 items-baseline">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest min-w-[100px]">
                                        {kind}:
                                    </span>
                                    <div className="flex flex-wrap gap-2.5">
                                        {list.map((s, idx) => (
                                            <span key={idx} className="bg-black text-white px-3 py-1 text-[10px] font-bold uppercase tracking-tight rounded-sm">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Links */}
                {(data.links.github || data.links.linkedin) && (
                    <footer className="mt-auto pt-12 border-t border-gray-100 flex justify-center gap-12 print-no-break">
                        {data.links.github && (
                            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                                GitHub: <span className="text-black italic normal-case">{data.links.github}</span>
                            </div>
                        )}
                        {data.links.linkedin && (
                            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                                LinkedIn: <span className="text-black italic normal-case">{data.links.linkedin}</span>
                            </div>
                        )}
                    </footer>
                )}

                <div className="mt-16 text-[10px] text-gray-200 text-center uppercase tracking-[0.4em] print:hidden">
                    Elite Artifact — Powered by AI Resume Builder
                </div>
            </div>

            {/* Bottom Padding for Scrollability */}
            <div className="h-20 print:hidden" />
        </div>
    );
}

function SectionHeader({ title, template }: { title: string, template: TemplateId }) {
    if (template === 'minimal') {
        return <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-300 border-b border-gray-100 pb-2 mb-4">{title}</h2>;
    }
    return (
        <h2 className={`text-xs font-bold uppercase tracking-[0.2em] border-l-4 border-black pl-4 mb-6`}>{title}</h2>
    );
}
