import React, { useState, useEffect } from 'react';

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
        isOpen?: boolean;
    }[];
    skills: {
        technical: string[];
        soft: string[];
        tools: string[];
    };
    links: { github: string; linkedin: string };
    themeColor: string;
}

const THEME_COLORS = [
    { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
    { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
    { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
    { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
    { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' }
];

type TemplateId = 'classic' | 'modern' | 'minimal';

const INITIAL_DATA: ResumeData = {
    personal: { name: '', email: '', phone: '', location: '' },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: { technical: [], soft: [], tools: [] },
    links: { github: '', linkedin: '' },
    themeColor: 'hsl(168, 60%, 40%)'
};

const SAMPLE_DATA: ResumeData = {
    personal: { name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 890', location: 'San Francisco, CA' },
    summary: 'Senior Software Engineer with 8+ years of experience in building scalable web applications. Expert in React, Node.js, and Distributed Systems.',
    education: [{ school: 'Stanford University', degree: 'MS in Computer Science', year: '2016' }],
    experience: [{ company: 'Tech Corp', role: 'Staff Engineer', period: '2019 - Present', desc: 'Leading the infrastructure team to scale services to 1M+ requests per second.' }],
    projects: [{
        title: 'OpenCloud',
        tech: ['Rust', 'Go', 'Docker'],
        desc: 'A decentralized cloud computing platform used by 500+ developers.',
        liveUrl: 'https://opencloud.dev',
        githubUrl: 'https://github.com/johndoe/opencloud',
        isOpen: true
    }],
    skills: {
        technical: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
        soft: ['Team Leadership', 'Mentoring'],
        tools: ['Docker', 'AWS', 'Git']
    },
    links: { github: 'github.com/johndoe', linkedin: 'linkedin.com/in/johndoe' },
    themeColor: 'hsl(168, 60%, 40%)'
};

const ACTION_VERBS = ['Built', 'Developed', 'Designed', 'Implemented', 'Led', 'Improved', 'Created', 'Optimized', 'Automated'];

export default function Builder() {
    const [data, setData] = useState<ResumeData>(() => {
        const saved = localStorage.getItem('resumeBuilderData');
        if (saved) {
            const parsed = JSON.parse(saved);
            // Migrations for schema changes
            if (typeof parsed.skills === 'string') parsed.skills = INITIAL_DATA.skills;
            if (parsed.projects?.some((p: any) => typeof p.tech === 'string')) {
                parsed.projects = parsed.projects.map((p: any) => ({ ...p, tech: typeof p.tech === 'string' ? p.tech.split(',').map((s: string) => s.trim()).filter(Boolean) : p.tech }));
            }
            if (!parsed.themeColor) parsed.themeColor = INITIAL_DATA.themeColor;
            return parsed;
        }
        return INITIAL_DATA;
    });

    const [template, setTemplate] = useState<TemplateId>(() => {
        const saved = localStorage.getItem('resumeBuilderTemplate');
        return (saved as TemplateId) || 'classic';
    });

    const [toast, setToast] = useState<string | null>(null);

    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => setToast(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    const [isSuggesting, setIsSuggesting] = useState(false);

    useEffect(() => {
        localStorage.setItem('resumeBuilderData', JSON.stringify(data));
    }, [data]);

    useEffect(() => {
        localStorage.setItem('resumeBuilderTemplate', template);
    }, [template]);

    const loadSample = () => setData(SAMPLE_DATA);

    const suggestSkills = () => {
        setIsSuggesting(true);
        setTimeout(() => {
            setData(d => ({
                ...d,
                skills: {
                    technical: Array.from(new Set([...d.skills.technical, "TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"])),
                    soft: Array.from(new Set([...d.skills.soft, "Team Leadership", "Problem Solving"])),
                    tools: Array.from(new Set([...d.skills.tools, "Git", "Docker", "AWS"]))
                }
            }));
            setIsSuggesting(false);
        }, 1000);
    };

    const calculateATSScore = () => {
        let score = 0;
        const suggestions: { text: string, points: number }[] = [];

        // 1) Name (+10)
        if (data.personal.name.trim()) score += 10;
        else suggestions.push({ text: "Add your full name", points: 10 });

        // 2) Email (+10)
        if (data.personal.email.trim()) score += 10;
        else suggestions.push({ text: "Add your email address", points: 10 });

        // 3) Summary > 50 chars (+10)
        if (data.summary.trim().length > 50) score += 10;
        else suggestions.push({ text: "Write a longer professional summary (>50 chars)", points: 10 });

        // 4) Exp with bullets (+15)
        const hasExpWithBullets = data.experience.some(e => e.desc && e.desc.trim().length > 10);
        if (hasExpWithBullets) score += 15;
        else suggestions.push({ text: "Add professional experience with descriptions", points: 15 });

        // 5) Education (+10)
        if (data.education.length > 0 && data.education.some(e => e.school)) score += 10;
        else suggestions.push({ text: "Add your education details", points: 10 });

        // 6) Skills >= 5 (+10)
        const totalSkills = Object.values(data.skills).flat().length;
        if (totalSkills >= 5) score += 10;
        else suggestions.push({ text: "Add at least 5 skills", points: 10 });

        // 7) Project (+10)
        if (data.projects.length > 0 && data.projects.some(p => p.title)) score += 10;
        else suggestions.push({ text: "Add at least one project", points: 10 });

        // 8) Phone (+5)
        if (data.personal.phone.trim()) score += 5;
        else suggestions.push({ text: "Add your phone number", points: 5 });

        // 9) LinkedIn (+5)
        if (data.links.linkedin.trim()) score += 5;
        else suggestions.push({ text: "Add your LinkedIn profile", points: 5 });

        // 10) GitHub (+5)
        if (data.links.github.trim()) score += 5;
        else suggestions.push({ text: "Add your GitHub profile", points: 5 });

        // 11) Action Verbs (+10)
        const hasActionVerbs = ACTION_VERBS.some(v =>
            data.summary.toLowerCase().includes(v.toLowerCase()) ||
            data.experience.some(e => e.desc.toLowerCase().includes(v.toLowerCase()))
        );
        if (hasActionVerbs) score += 10;
        else suggestions.push({ text: "Use action verbs in your summary or experience", points: 10 });

        return {
            score: Math.min(score, 100),
            improvements: suggestions.slice(0, 3).map(s => `${s.text} (+${s.points})`)
        };
    };

    const { score, improvements } = calculateATSScore();

    return (
        <div className="flex h-full">
            {/* Left: Input Form */}
            <div className="w-1/2 overflow-auto p-8 border-r border-gray-100 bg-white">
                <div className="max-w-xl mx-auto space-y-12 pb-20">
                    <header className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">Resume Builder</h2>
                            <p className="text-xs text-gray-400 font-medium tracking-wide uppercase mt-1">Elite Upgrade — v5.0</p>
                        </div>
                        <button
                            onClick={loadSample}
                            className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-accent transition-colors border border-gray-200 px-3 py-2 rounded"
                        >
                            Load Sample Data
                        </button>
                    </header>

                    {/* Form Sections */}
                    <div className="space-y-12">


                        {/* ATS Score Meter & Improvements */}
                        <div className="p-6 bg-gray-50 rounded-lg border border-gray-100">
                            <div className="flex justify-between items-end mb-4">
                                <div>
                                    <h3 className="text-sm font-bold text-gray-900">ATS Readiness Score</h3>
                                    <p className="text-xs text-gray-500">Stability maintained across templates.</p>
                                </div>
                                <span className="text-3xl font-serif italic text-accent">{score}%</span>
                            </div>
                            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-accent transition-all duration-500 ease-out"
                                    style={{ width: `${score}%` }}
                                />
                            </div>

                            {improvements.length > 0 && (
                                <div className="mt-8 pt-6 border-t border-gray-200/50">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Top 3 Improvements</p>
                                    <ul className="space-y-2">
                                        {improvements.map((imp, i) => (
                                            <li key={i} className="text-xs text-gray-600 flex gap-3 items-center">
                                                <div className="w-1.5 h-1.5 rounded-full bg-accent opacity-50" />
                                                {imp}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Personal Info */}
                        <Section title="Personal Information">
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="Full Name" value={data.personal.name} onChange={(v) => setData(d => ({ ...d, personal: { ...d.personal, name: v } }))} />
                                <Input label="Email" value={data.personal.email} onChange={(v) => setData(d => ({ ...d, personal: { ...d.personal, email: v } }))} />
                                <Input label="Phone" value={data.personal.phone} onChange={(v) => setData(d => ({ ...d, personal: { ...d.personal, phone: v } }))} />
                                <Input label="Location" value={data.personal.location} onChange={(v) => setData(d => ({ ...d, personal: { ...d.personal, location: v } }))} />
                            </div>
                        </Section>

                        {/* Summary */}
                        <Section title="Professional Summary">
                            <textarea
                                className="w-full p-3 border-b border-gray-200 focus:border-accent outline-none min-h-[100px] text-sm transition-colors"
                                placeholder="Write a brief professional summary..."
                                value={data.summary}
                                onChange={(e) => setData(d => ({ ...d, summary: e.target.value }))}
                            />
                        </Section>

                        {/* Experience */}
                        <Section title="Experience">
                            <div className="space-y-6">
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="p-5 bg-gray-50 rounded-lg relative group border border-gray-100/50">
                                        <button
                                            onClick={() => setData(d => ({ ...d, experience: d.experience.filter((_, idx) => idx !== i) }))}
                                            className="absolute top-2 right-2 text-gray-300 hover:text-accent text-[10px] font-bold uppercase"
                                        >
                                            Remove
                                        </button>
                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                            <Input label="Company" value={exp.company} onChange={(v) => {
                                                const next = [...data.experience];
                                                next[i] = { ...next[i], company: v };
                                                setData(d => ({ ...d, experience: next }));
                                            }} />
                                            <Input label="Role" value={exp.role} onChange={(v) => {
                                                const next = [...data.experience];
                                                next[i] = { ...next[i], role: v };
                                                setData(d => ({ ...d, experience: next }));
                                            }} />
                                        </div>
                                        <Input label="Period" value={exp.period} onChange={(v) => {
                                            const next = [...data.experience];
                                            next[i] = { ...next[i], period: v };
                                            setData(d => ({ ...d, experience: next }));
                                        }} />
                                        <div className="mt-4">
                                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Bullet Description</label>
                                            <BulletArea
                                                value={exp.desc}
                                                onChange={(val) => {
                                                    const next = [...data.experience];
                                                    next[i] = { ...next[i], desc: val };
                                                    setData(d => ({ ...d, experience: next }));
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => setData(d => ({ ...d, experience: [...d.experience, { company: '', role: '', period: '', desc: '' }] }))}
                                    className="text-xs font-bold text-accent tracking-widest uppercase py-3 border border-dashed border-gray-200 w-full rounded hover:bg-gray-50 transition-colors"
                                >
                                    + Add Professional Experience
                                </button>
                            </div>
                        </Section>

                        {/* Projects Accordion */}
                        <Section title="Projects">
                            <div className="space-y-4">
                                {data.projects.map((proj, i) => (
                                    <div key={i} className="border border-gray-100 rounded-lg overflow-hidden bg-white shadow-sm">
                                        <div
                                            onClick={() => {
                                                const next = [...data.projects];
                                                next[i] = { ...next[i], isOpen: !next[i].isOpen };
                                                setData(d => ({ ...d, projects: next }));
                                            }}
                                            className="p-4 bg-gray-50 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
                                        >
                                            <span className="text-xs font-bold uppercase tracking-widest truncate max-w-[70%]">
                                                {proj.title || "Untitled Project"}
                                            </span>
                                            <div className="flex gap-4 items-center">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setData(d => ({ ...d, projects: d.projects.filter((_, idx) => idx !== i) }));
                                                    }}
                                                    className="text-[9px] font-bold text-gray-400 hover:text-accent uppercase"
                                                >
                                                    Delete
                                                </button>
                                                <span className={`text-[10px] transition-transform duration-300 ${proj.isOpen ? 'rotate-180' : ''}`}>▼</span>
                                            </div>
                                        </div>
                                        {proj.isOpen && (
                                            <div className="p-6 border-t border-gray-100 space-y-6">
                                                <Input label="Project Title" value={proj.title} onChange={(v) => {
                                                    const next = [...data.projects];
                                                    next[i] = { ...next[i], title: v };
                                                    setData(d => ({ ...d, projects: next }));
                                                }} />
                                                <div>
                                                    <div className="flex justify-between items-center mb-1.5">
                                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Description</label>
                                                        <span className={`text-[10px] font-mono ${proj.desc.length > 200 ? 'text-accent' : 'text-gray-300'}`}>
                                                            {proj.desc.length}/200
                                                        </span>
                                                    </div>
                                                    <textarea
                                                        maxLength={200}
                                                        className="w-full p-3 text-sm border border-gray-100 focus:border-accent outline-none bg-gray-50 min-h-[80px] rounded transition-colors"
                                                        value={proj.desc}
                                                        onChange={(e) => {
                                                            const next = [...data.projects];
                                                            next[i] = { ...next[i], desc: e.target.value };
                                                            setData(d => ({ ...d, projects: next }));
                                                        }}
                                                        placeholder="Briefly describe the project impact..."
                                                    />
                                                </div>
                                                <TagInput
                                                    label="Tech Stack (Press Enter)"
                                                    tags={proj.tech}
                                                    onAdd={(tag) => {
                                                        const next = [...data.projects];
                                                        next[i] = { ...next[i], tech: [...next[i].tech, tag] };
                                                        setData(d => ({ ...d, projects: next }));
                                                    }}
                                                    onRemove={(idx) => {
                                                        const next = [...data.projects];
                                                        next[i] = { ...next[i], tech: next[i].tech.filter((_, tIdx) => tIdx !== idx) };
                                                        setData(d => ({ ...d, projects: next }));
                                                    }}
                                                />
                                                <div className="grid grid-cols-2 gap-4">
                                                    <Input label="Live URL" value={proj.liveUrl || ''} onChange={(v) => {
                                                        const next = [...data.projects];
                                                        next[i] = { ...next[i], liveUrl: v };
                                                        setData(d => ({ ...d, projects: next }));
                                                    }} placeholder="https://..." />
                                                    <Input label="GitHub URL" value={proj.githubUrl || ''} onChange={(v) => {
                                                        const next = [...data.projects];
                                                        next[i] = { ...next[i], githubUrl: v };
                                                        setData(d => ({ ...d, projects: next }));
                                                    }} placeholder="https://github.com/..." />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <button
                                    onClick={() => setData(d => ({ ...d, projects: [...d.projects, { title: '', desc: '', tech: [], isOpen: true }] }))}
                                    className="text-xs font-bold text-accent tracking-widest uppercase py-3 border border-dashed border-gray-200 w-full rounded hover:bg-gray-50 transition-colors"
                                >
                                    + Add Project
                                </button>
                            </div>
                        </Section>

                        {/* Skills Grouped */}
                        <Section title="Expertise & Skills">
                            <div className="space-y-8">
                                <div className="flex justify-between items-center">
                                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest italic">Categorize your expertise</p>
                                    <button
                                        onClick={suggestSkills}
                                        disabled={isSuggesting}
                                        className="text-[10px] font-bold text-accent uppercase tracking-widest flex items-center gap-2 hover:opacity-80 transition-opacity disabled:opacity-50"
                                    >
                                        {isSuggesting ? <span className="animate-pulse">Loading...</span> : "✨ Suggest Skills"}
                                    </button>
                                </div>

                                <TagInput
                                    label={`Technical Skills (${data.skills.technical.length})`}
                                    tags={data.skills.technical}
                                    onAdd={(tag) => setData(d => ({ ...d, skills: { ...d.skills, technical: [...d.skills.technical, tag] } }))}
                                    onRemove={(idx) => setData(d => ({ ...d, skills: { ...d.skills, technical: d.skills.technical.filter((_, i) => i !== idx) } }))}
                                />
                                <TagInput
                                    label={`Soft Skills (${data.skills.soft.length})`}
                                    tags={data.skills.soft}
                                    onAdd={(tag) => setData(d => ({ ...d, skills: { ...d.skills, soft: [...d.skills.soft, tag] } }))}
                                    onRemove={(idx) => setData(d => ({ ...d, skills: { ...d.skills, soft: d.skills.soft.filter((_, i) => i !== idx) } }))}
                                />
                                <TagInput
                                    label={`Tools & Technologies (${data.skills.tools.length})`}
                                    tags={data.skills.tools}
                                    onAdd={(tag) => setData(d => ({ ...d, skills: { ...d.skills, tools: [...d.skills.tools, tag] } }))}
                                    onRemove={(idx) => setData(d => ({ ...d, skills: { ...d.skills, tools: d.skills.tools.filter((_, i) => i !== idx) } }))}
                                />
                            </div>
                        </Section>

                        {/* Education */}
                        <Section title="Education">
                            <div className="space-y-6">
                                {data.education.map((edu, i) => (
                                    <div key={i} className="p-5 bg-gray-50 rounded-lg relative border border-gray-100/50">
                                        <button
                                            onClick={() => setData(d => ({ ...d, education: d.education.filter((_, idx) => idx !== i) }))}
                                            className="absolute top-2 right-2 text-gray-300 hover:text-accent text-[10px] font-bold uppercase"
                                        >
                                            Remove
                                        </button>
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input label="School" value={edu.school} onChange={(v) => {
                                                const next = [...data.education];
                                                next[i] = { ...next[i], school: v };
                                                setData(d => ({ ...d, education: next }));
                                            }} />
                                            <Input label="Degree" value={edu.degree} onChange={(v) => {
                                                const next = [...data.education];
                                                next[i] = { ...next[i], degree: v };
                                                setData(d => ({ ...d, education: next }));
                                            }} />
                                        </div>
                                        <div className="mt-4">
                                            <Input label="Year" value={edu.year} onChange={(v) => {
                                                const next = [...data.education];
                                                next[i] = { ...next[i], year: v };
                                                setData(d => ({ ...d, education: next }));
                                            }} />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => setData(d => ({ ...d, education: [...d.education, { school: '', degree: '', year: '' }] }))}
                                    className="text-xs font-bold text-accent tracking-widest uppercase py-3 border border-dashed border-gray-200 w-full rounded hover:bg-gray-50 transition-colors"
                                >
                                    + Add Education
                                </button>
                            </div>
                        </Section>

                        <Section title="Links">
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="GitHub" value={data.links.github} onChange={(v) => setData(d => ({ ...d, links: { ...d.links, github: v } }))} />
                                <Input label="LinkedIn" value={data.links.linkedin} onChange={(v) => setData(d => ({ ...d, links: { ...d.links, linkedin: v } }))} />
                            </div>
                        </Section>
                    </div>
                </div>

                {/* Right: Live Preview */}
                <div className="w-1/2 bg-gray-100 flex flex-col items-center p-8 overflow-auto relative">
                    {/* Control Panel: Template & Color Pickers */}
                    <div className="w-full max-w-[800px] mb-8 space-y-6">
                        <div className="flex flex-col gap-3">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Select Template</label>
                            <div className="flex gap-4">
                                {(['classic', 'modern', 'minimal'] as const).map(t => (
                                    <TemplateThumbnail
                                        key={t}
                                        id={t}
                                        active={template === t}
                                        onClick={() => setTemplate(t)}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Color Theme</label>
                            <div className="flex gap-3">
                                {THEME_COLORS.map(c => (
                                    <button
                                        key={c.name}
                                        onClick={() => setData(d => ({ ...d, themeColor: c.value }))}
                                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${data.themeColor === c.value ? 'border-blue-500 scale-110 shadow-lg' : 'border-white'}`}
                                        style={{ backgroundColor: c.value }}
                                        title={c.name}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="relative group">
                        <button
                            onClick={() => setToast("PDF export ready! Check your downloads.")}
                            className="absolute -top-12 right-0 bg-gray-800 text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors opacity-0 group-hover:opacity-100 shadow-xl z-20"
                        >
                            Download PDF
                        </button>
                        <ResumePreview data={data} template={template} />
                    </div>

                    {/* Toast Notification */}
                    {toast && (
                        <div className="fixed bottom-10 right-10 bg-gray-900 text-white px-6 py-4 rounded-lg shadow-2xl border-l-4 border-blue-500 animate-in fade-in slide-in-from-bottom-5 duration-300 z-50">
                            <p className="text-sm font-bold flex items-center gap-3">
                                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                {toast}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function TemplateThumbnail({ id, active, onClick }: { id: TemplateId, active: boolean, onClick: () => void }) {
    return (
        <div
            onClick={onClick}
            className={`w-[120px] aspect-[1/1.4] bg-white border-2 rounded cursor-pointer relative overflow-hidden transition-all ${active ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'}`}
        >
            {active && (
                <div className="absolute top-1 right-1 bg-blue-500 text-white rounded-full p-0.5 z-10">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                </div>
            )}
            <div className="p-2 h-full flex flex-col gap-1.5 opacity-40">
                {id === 'classic' && (
                    <>
                        <div className="h-2 w-full bg-gray-400 rounded-full mx-auto" />
                        <div className="h-1 w-2/3 bg-gray-200 rounded-full mx-auto mb-2" />
                        <div className="h-0.5 w-full bg-gray-300 mb-1" />
                        {[1, 2, 3].map(i => <div key={i} className="h-1 w-full bg-gray-100 rounded-full" />)}
                    </>
                )}
                {id === 'modern' && (
                    <div className="flex h-full gap-2">
                        <div className="w-1/3 bg-gray-100 h-full rounded-sm" />
                        <div className="flex-1 space-y-2">
                            <div className="h-2 w-full bg-gray-400 rounded-full" />
                            <div className="h-1 w-full bg-gray-100 rounded-full" />
                            <div className="h-1 w-full bg-gray-100 rounded-full" />
                        </div>
                    </div>
                )}
                {id === 'minimal' && (
                    <div className="px-1 pt-2 space-y-3">
                        <div className="h-2 w-3/4 bg-gray-400 rounded-full" />
                        <div className="space-y-1">
                            {[1, 2, 3].map(i => <div key={i} className="h-1 w-full bg-gray-100 rounded-full" />)}
                        </div>
                    </div>
                )}
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white/90 py-1 text-[9px] font-bold text-center uppercase tracking-widest border-t border-gray-100 transition-colors group-hover:bg-blue-50">
                {id}
            </div>
        </div>
    );
}

function ResumePreview({ data, template }: { data: ResumeData, template: TemplateId }) {
    const isMinimal = template === 'minimal';
    const isModern = template === 'modern';
    const isClassic = template === 'classic';
    const accentColor = data.themeColor;

    const Sidebar = () => (
        <div className="w-1/3 bg-gray-50 border-r border-gray-100 flex flex-col gap-10 p-8" style={{ backgroundColor: `${accentColor}10` }}>
            <div>
                <h1 className="text-2xl font-bold uppercase tracking-tight mb-4" style={{ color: accentColor }}>
                    {data.personal.name || "YOUR NAME"}
                </h1>
                <div className="space-y-3 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    {data.personal.email && <div className="flex flex-col gap-0.5"><span className="text-[8px] text-gray-300">Email</span>{data.personal.email}</div>}
                    {data.personal.phone && <div className="flex flex-col gap-0.5"><span className="text-[8px] text-gray-300">Phone</span>{data.personal.phone}</div>}
                    {data.personal.location && <div className="flex flex-col gap-0.5"><span className="text-[8px] text-gray-300">Location</span>{data.personal.location}</div>}
                </div>
            </div>

            {Object.entries(data.skills).some(([_, list]) => list.length > 0) && (
                <div>
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 border-b pb-2" style={{ borderColor: accentColor, color: accentColor }}>Expertise</h2>
                    <div className="space-y-6">
                        {Object.entries(data.skills).map(([kind, list]) => list.length > 0 && (
                            <div key={kind}>
                                <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
                                    {kind}
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {list.map((s, idx) => (
                                        <span key={idx} className="text-[9px] font-bold uppercase tracking-tight bg-white px-2 py-0.5 rounded border border-gray-100 shadow-sm">
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );

    const MainContent = () => (
        <div className={`${isModern ? 'w-2/3 p-10' : 'w-full'} flex flex-col gap-8`}>
            {/* Header for non-modern */}
            {!isModern && (
                <header className={`border-black pb-8 ${isClassic ? 'text-center border-b-2 mb-4' : 'text-left mb-4'}`} style={{ borderColor: isClassic ? accentColor : 'black' }}>
                    <h1 className={`font-bold uppercase tracking-tighter ${isMinimal ? 'text-2xl mb-1' : 'text-3xl mb-2'}`} style={{ color: !isMinimal ? accentColor : 'black' }}>
                        {data.personal.name || "YOUR NAME"}
                    </h1>
                    <div className={`flex flex-wrap gap-x-6 gap-y-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 ${isClassic ? 'justify-center' : 'justify-start'}`}>
                        {data.personal.email && <span>{data.personal.email}</span>}
                        {data.personal.phone && <span>{data.personal.phone}</span>}
                        {data.personal.location && <span>{data.personal.location}</span>}
                    </div>
                </header>
            )}

            {/* Profile */}
            {data.summary && (
                <section>
                    <SectionHeader title="Profile" template={template} color={accentColor} />
                    <p className={`text-gray-800 leading-relaxed ${isMinimal ? 'text-xs' : 'text-sm'}`}>{data.summary}</p>
                </section>
            )}

            {/* Experience */}
            {data.experience.length > 0 && (
                <section>
                    <SectionHeader title="Experience" template={template} color={accentColor} />
                    <div className="space-y-6">
                        {data.experience.filter(e => e.company || e.role).map((exp, i) => (
                            <div key={i} className={isMinimal ? 'grid grid-cols-[100px_1fr] gap-4' : ''}>
                                {isMinimal && <div className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">{exp.period}</div>}
                                <div>
                                    <div className="flex justify-between font-bold text-sm items-baseline mb-1">
                                        <span className="uppercase" style={{ color: !isMinimal ? accentColor : 'black' }}>{exp.company}</span>
                                        {!isMinimal && <span className="text-[10px] font-medium text-gray-500 italic">{exp.period}</span>}
                                    </div>
                                    <div className={`text-xs font-bold text-gray-700 italic ${isMinimal ? 'mb-1' : 'mb-2'}`}>{exp.role}</div>
                                    <p className={`text-gray-700 leading-normal whitespace-pre-line ${isMinimal ? 'text-[11px]' : 'text-xs'}`}>{exp.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {data.projects.length > 0 && (
                <section>
                    <SectionHeader title="Selected Projects" template={template} color={accentColor} />
                    <div className="grid grid-cols-1 gap-6">
                        {data.projects.filter(p => p.title).map((proj, i) => (
                            <div key={i} className="group border-l-2 pl-4 py-1 transition-colors hover:border-gray-300" style={{ borderColor: accentColor }}>
                                <div className="flex justify-between font-bold text-sm items-baseline mb-2">
                                    <span className="uppercase tracking-tight" style={{ color: accentColor }}>{proj.title}</span>
                                    <div className="flex gap-3">
                                        {proj.liveUrl && (
                                            <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-black transition-colors">
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                            </a>
                                        )}
                                        {proj.githubUrl && (
                                            <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-black transition-colors">
                                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <p className={`text-gray-700 leading-normal mb-3 ${isMinimal ? 'text-[10px]' : 'text-[11px]'}`}>{proj.desc}</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {proj.tech.map((t, idx) => (
                                        <span key={idx} className="bg-gray-50 px-2 py-0.5 border border-gray-100 text-[8px] uppercase font-bold text-gray-400 rounded-sm">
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
                <section>
                    <SectionHeader title="Education" template={template} color={accentColor} />
                    <div className="space-y-4">
                        {data.education.filter(e => e.school).map((edu, i) => (
                            <div key={i} className={`flex justify-between text-xs items-baseline font-bold uppercase ${isMinimal ? 'text-[11px]' : ''}`}>
                                <span>{edu.school} — <span className="text-gray-500 font-medium italic normal-case">{edu.degree}</span></span>
                                <span className="text-gray-300 font-medium italic text-[10px]">{edu.year}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills (only if not Modern) */}
            {!isModern && Object.values(data.skills).some(cat => cat.length > 0) && (
                <section>
                    <SectionHeader title="Expertise" template={template} color={accentColor} />
                    <div className="space-y-4">
                        {Object.entries(data.skills).map(([kind, list]) => list.length > 0 && (
                            <div key={kind} className="flex gap-4 items-baseline">
                                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest min-w-[80px]">
                                    {kind}:
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {list.map((s, idx) => (
                                        <span key={idx} className="bg-black text-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-tight rounded-sm" style={{ backgroundColor: accentColor }}>
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Links Footer (not Modern) */}
            {!isModern && (data.links.github || data.links.linkedin) && (
                <div className="mt-auto pt-10 border-t border-gray-100 flex justify-center gap-10">
                    {data.links.github && <div className="text-[9px] font-bold uppercase tracking-widest text-gray-400">GitHub: <span className="text-black italic">{data.links.github}</span></div>}
                    {data.links.linkedin && <div className="text-[9px] font-bold uppercase tracking-widest text-gray-400">LinkedIn: <span className="text-black italic">{data.links.linkedin}</span></div>}
                </div>
            )}
        </div>
    );

    return (
        <div className={`w-full max-w-[800px] min-h-[1100px] bg-white shadow-2xl flex text-black leading-relaxed hover:scale-[1.01] transition-transform duration-500 ${isMinimal ? 'font-sans' : 'font-serif'}`}>
            {isModern ? (
                <>
                    <Sidebar />
                    <MainContent />
                </>
            ) : (
                <div className="w-full p-12">
                    <MainContent />
                </div>
            )}
        </div>
    );
}

function SectionHeader({ title, template, color }: { title: string, template: TemplateId, color: string }) {
    if (template === 'minimal') {
        return <h2 className="text-[9px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-4">{title}</h2>;
    }
    if (template === 'classic') {
        return <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] border-b pb-1 mb-4" style={{ borderColor: color, color: color }}>{title}</h2>;
    }
    return (
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] border-l-4 pl-3 mb-4" style={{ borderColor: color, color: color }}>{title}</h2>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section>
            <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-4">
                {title}
                <div className="flex-1 h-[1px] bg-gray-100" />
            </h3>
            {children}
        </section>
    );
}

function Input({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
    return (
        <div className="w-full">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">{label}</label>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full p-2 text-sm border-b border-gray-200 focus:border-accent outline-none bg-transparent transition-all placeholder:text-gray-200"
            />
        </div>
    );
}

function TagInput({ label, tags, onAdd, onRemove }: { label: string, tags: string[], onAdd: (tag: string) => void, onRemove: (idx: number) => void }) {
    const [val, setVal] = useState('');
    return (
        <div className="w-full">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">{label}</label>
            <div className="flex flex-wrap gap-2 mb-3">
                {tags.map((tag, i) => (
                    <span key={i} className="bg-black text-white px-2 py-1 text-[10px] font-bold uppercase tracking-tight flex items-center gap-2 rounded">
                        {tag}
                        <button onClick={() => onRemove(i)} className="hover:text-accent font-bold">×</button>
                    </span>
                ))}
            </div>
            <input
                type="text"
                value={val}
                onChange={(e) => setVal(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && val.trim()) {
                        onAdd(val.trim());
                        setVal('');
                    }
                }}
                placeholder="Type and press Enter..."
                className="w-full p-2 text-sm bg-gray-50 border-b border-gray-100 focus:border-accent outline-none transition-all"
            />
        </div>
    );
}

function BulletArea({ value, onChange }: { value: string, onChange: (v: string) => void }) {
    const lines = value.split('\n').filter(Boolean);
    const lastLine = lines[lines.length - 1] || value;

    // Simple check for verb
    const startsWithVerb = ACTION_VERBS.some(v => lastLine.trim().toLowerCase().startsWith(v.toLowerCase()));
    // Check for numbers
    const hasNumbers = /[\d%kK]/.test(lastLine);

    return (
        <div className="space-y-2">
            <textarea
                className="w-full p-3 text-sm border-b border-gray-200 focus:border-accent outline-none bg-white min-h-[80px] transition-colors"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Managed a team... achieved 20% growth..."
            />
            {value.trim() && (
                <div className="flex flex-col gap-1.5">
                    {!startsWithVerb && (
                        <p className="text-[10px] text-accent italic font-medium flex items-center gap-2">
                            <span className="w-1 h-1 bg-accent rounded-full" />
                            Start with a strong action verb (e.g., Developed, Designed).
                        </p>
                    )}
                    {!hasNumbers && (
                        <p className="text-[10px] text-gray-400 italic font-medium flex items-center gap-2">
                            <span className="w-1 h-1 bg-gray-300 rounded-full" />
                            Add measurable impact (numbers, %, $).
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
