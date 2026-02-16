
export interface AnalysisRound {
    roundTitle: string;
    focusAreas: string[];
    whyItMatters: string;
}

export interface AnalysisChecklist {
    roundTitle: string;
    items: string[];
}

export interface AnalysisDayPlan {
    day: number;
    focus: string;
    tasks: string[];
}

export interface ExtractedSkills {
    coreCS: string[];
    languages: string[];
    web: string[];
    data: string[];
    cloud: string[];
    testing: string[];
    other: string[];
}

export interface AnalysisEntry {
    id: string;
    createdAt: string;
    company: string | "";
    role: string | "";
    jdText: string;
    extractedSkills: ExtractedSkills;
    roundMapping: AnalysisRound[];
    checklist: AnalysisChecklist[];
    plan7Days: AnalysisDayPlan[];
    questions: string[];
    baseScore: number;
    skillConfidenceMap: { [skill: string]: "know" | "practice" };
    finalScore: number;
    updatedAt: string;
}

const STORAGE_KEY = 'kodnest_analysis_history';

export function getAnalysisHistory(): AnalysisEntry[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];

        // Filter out corrupted entries that don't satisfy basic schema
        return parsed.filter(entry => entry && entry.id && entry.createdAt && entry.extractedSkills);
    } catch (e) {
        console.error("Failed to parse analysis history", e);
        return [];
    }
}

export function saveAnalysis(entry: AnalysisEntry): void {
    if (typeof window === 'undefined') return;
    const history = getAnalysisHistory();
    // Prepend new entry, limit to maybe 20
    const updated = [entry, ...history.filter(e => e.id !== entry.id)].slice(0, 20);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function getAnalysisById(id: string): AnalysisEntry | null {
    const history = getAnalysisHistory();
    return history.find(e => e.id === id) || null;
}

export function updateAnalysisEntry(entry: AnalysisEntry): void {
    saveAnalysis(entry);
}
