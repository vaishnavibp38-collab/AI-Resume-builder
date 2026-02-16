import { AnalysisEntry, ExtractedSkills } from './analysisHistory';
import { getRoundMapping } from './roundMapping';
import { CompanySize } from './companyIntel';

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

const SKILL_KEYWORDS: Record<keyof ExtractedSkills, string[]> = {
    coreCS: ['dsa', 'structure', 'algorithm', 'system design', 'oop', 'os', 'dbms', 'network'],
    languages: ['javascript', 'typescript', 'python', 'java', 'c++', 'go', 'rust', 'ruby', 'php', 'swift'],
    web: ['react', 'angular', 'vue', 'html', 'css', 'node', 'express', 'next', 'tailwind', 'redux'],
    data: ['sql', 'mongo', 'postgres', 'redis', 'nosql', 'kafka', 'spark', 'hadoop'],
    cloud: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform'],
    testing: ['jest', 'selenium', 'cypress', 'mocha', 'junit'],
    other: ['communication', 'problem solving', 'leadership', 'agile', 'scrum']
};

export function analyzeJD(jdText: string, company: string = "", role: string = ""): AnalysisEntry {
    const lowerJD = jdText.toLowerCase();

    // 1. Extract Skills
    const extractedSkills: ExtractedSkills = {
        coreCS: [], languages: [], web: [], data: [], cloud: [], testing: [], other: []
    };

    let totalSkillsFound = 0;

    (Object.keys(SKILL_KEYWORDS) as Array<keyof ExtractedSkills>).forEach(category => {
        SKILL_KEYWORDS[category].forEach(keyword => {
            if (lowerJD.includes(keyword)) {
                if (!extractedSkills[category].includes(keyword)) { // avoid dupes if array has dupes
                    extractedSkills[category].push(keyword.charAt(0).toUpperCase() + keyword.slice(1));
                    totalSkillsFound++;
                }
            }
        });
    });

    // Default behavior if no skills detected
    if (totalSkillsFound === 0) {
        extractedSkills.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    // 2. Generate Rounds (reuse existing logic mostly)
    // We infer company size from company name or just default to 'Mid-size' if unknown/empty
    // logic in roundMapping requires CompanySize
    const size: CompanySize = (company.toLowerCase().includes('google') || company.toLowerCase().includes('microsoft')) ? 'Enterprise' : 'Mid-size';

    // Flatten skills for round mapping
    const flatSkills = Object.values(extractedSkills).flat();
    const rawRounds = getRoundMapping(size, flatSkills);

    const roundMapping = rawRounds.map(r => ({
        roundTitle: r.name,
        focusAreas: [r.type, r.description], // Mapping existing fields to focusAreas
        whyItMatters: r.importance
    }));

    // 3. Generate Checklist & Plan (Heuristic)
    const checklist = roundMapping.map(r => ({
        roundTitle: r.roundTitle,
        items: [`Prepare for ${r.focusAreas[0]}`, "Practice 3 mock problems", "Review core concepts"]
    }));

    const plan7Days = Array.from({ length: 7 }, (_, i) => ({
        day: i + 1,
        focus: i < 2 ? "Hard Skills & Coding" : i < 5 ? "System Design & Projects" : "Behavioral & Mock",
        tasks: ["Solve 2 LeetCode Medium", "Read System Design approach", "Revise Resume"]
    }));

    // 4. Scoring
    // Base score computed once. Simple heuristic: 50 + (skills found * 5) capped at 90
    const baseScore = Math.min(90, 50 + (totalSkillsFound * 5));

    // Initial confidence map: all 'know' for now, or 'practice'. Let's default to 'practice'
    const skillConfidenceMap: { [skill: string]: "know" | "practice" } = {};
    flatSkills.forEach(s => skillConfidenceMap[s] = 'practice');

    const finalScore = baseScore; // Initially same as base

    return {
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        company,
        role,
        jdText,
        extractedSkills,
        roundMapping,
        checklist,
        plan7Days,
        questions: ["Tell me about yourself", "Why this role?", "Explain your recent project"],
        baseScore,
        skillConfidenceMap,
        finalScore
    };
}

export function updateScore(entry: AnalysisEntry): AnalysisEntry {
    // Re-calculate final score based on confidence map
    // For every 'know' skill, add 2 points to baseScore, capped at 100?
    // User requirement: "finalScore changes only based on skillConfidenceMap."
    // Let's say: Final = Base + (Count of 'know' / Total Skills) * (100 - Base)

    const skills = Object.keys(entry.skillConfidenceMap);
    if (skills.length === 0) {
        entry.finalScore = entry.baseScore;
        return entry;
    }

    const knownCount = skills.filter(s => entry.skillConfidenceMap[s] === 'know').length;
    const boost = Math.round((knownCount / skills.length) * (100 - entry.baseScore));
    entry.finalScore = entry.baseScore + boost;
    entry.updatedAt = new Date().toISOString();

    return entry;
}
