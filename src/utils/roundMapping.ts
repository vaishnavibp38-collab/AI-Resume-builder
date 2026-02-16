import { CompanySize } from './companyIntel'

export interface Round {
    name: string
    type: string
    description: string
    importance: string
}

export function getRoundMapping(companySize: CompanySize, skills: string[]): Round[] {
    const rounds: Round[] = []

    const hasFrontend = skills.some(s => /react|angular|vue|javascript|typescript|css|html/i.test(s))
    const hasBackend = skills.some(s => /node|java|python|go|ruby|sql|mongo/i.test(s))

    if (companySize === 'Enterprise') {
        rounds.push({
            name: 'Round 1: Online Assessment',
            type: 'Aptitude + DBA',
            description: '60-90 min test covering Quantitative Aptitude, Logical Reasoning, and 2-3 Medium DSA problems.',
            importance: 'Elimination round. Speed and accuracy are critical here.'
        })
        rounds.push({
            name: 'Round 2: Technical Interview I',
            type: 'DSA & Problem Solving',
            description: 'Face-to-face coding interview focusing on optimizing algorithms (Time/Space complexity). Expect questions on Arrays, Trees, or Graphs.',
            importance: 'Validates your raw problem-solving ability and coding standards.'
        })
        rounds.push({
            name: 'Round 3: Technical Interview II',
            type: 'CS Fundamentals & Core',
            description: 'Deep dive into OS, DBMS, Computer Networks, and sometimes OOPS. Might include a system design question for experienced roles.',
            importance: 'Checks the depth of your theoretical knowledge.'
        })
        rounds.push({
            name: 'Round 4: Managerial / HR',
            type: 'Behavioral',
            description: 'Discussion on projects, strengths/weaknesses, and situational questions.',
            importance: 'Assesses culture fit and long-term potential.'
        })
    } else if (companySize === 'Mid-size') {
        rounds.push({
            name: 'Round 1: Machine Coding / OA',
            type: 'Practical Coding',
            description: 'Either a DSA test or a small practical task (e.g., build a small API or UI component) to be submitted in 2-3 hours.',
            importance: 'Filters candidates who can actually write working code.'
        })
        rounds.push({
            name: 'Round 2: Technical Deep Dive',
            type: 'Stack Specific',
            description: `In-depth discussion on ${hasFrontend ? 'Frontend architecture' : 'Backend scalability'} and past projects. Live coding/debugging possibly.`,
            importance: 'Verifies if you have hands-on expertise in your claimed stack.'
        })
        rounds.push({
            name: 'Round 3: Hiring Manager',
            type: 'Bar Raiser',
            description: 'High-level system design discussion and behavioral alignment.',
            importance: 'Ensures you meet the engineering bar of the organization.'
        })
    } else {
        // Startup
        rounds.push({
            name: 'Round 1: Exploratory Call / Task',
            type: 'Screening',
            description: 'Quick call with CTO/Lead or a take-home assignment to build a feature relevant to the startup\'s product.',
            importance: 'Proves you can ship features quickly.'
        })
        rounds.push({
            name: 'Round 2: Live Pair Programming',
            type: 'Hands-on',
            description: 'Solving a real-world problem with an engineer. Less focus on reversing binary trees, more on code quality and logic.',
            importance: 'Assesses collaboration skills and how you think while coding.'
        })
        rounds.push({
            name: 'Round 3: Founder/Culture Fit',
            type: 'Culture',
            description: 'Chat with founders about vision, ownership, and your drive.',
            importance: 'Crucial for early-stage startups; they need aligned hustlers.'
        })
    }

    return rounds
}
