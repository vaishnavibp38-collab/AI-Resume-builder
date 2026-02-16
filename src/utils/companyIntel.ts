
export type CompanySize = 'Startup' | 'Mid-size' | 'Enterprise'

export interface CompanyIntel {
  name: string
  industry: string
  size: CompanySize
  hiringFocus: string
}

const KNOWN_ENTERPRISES = [
  'amazon', 'google', 'microsoft', 'adobe', 'salesforce', 'oracle',
  'ibm', 'accenture', 'infosys', 'tcs', 'wipro', 'cognizant',
  'capgemini', 'deloitte', 'jpmorgan', 'goldman sachs', 'cisco',
  'intel', 'samsung', 'flipkart', 'paytm', 'uber', 'ola'
]

const KNOWN_MID_SIZE = [
  'razorpay', 'cred', 'swiggy', 'zomato', 'freshworks', 'zoho',
  'browserstack', 'dream11', 'meesho', 'zerodha'
]

export function getCompanyIntel(companyName: string): CompanyIntel {
  const normalizedName = companyName.toLowerCase().trim()
  
  let size: CompanySize = 'Startup'
  let industry = 'Technology Services'

  if (KNOWN_ENTERPRISES.some(k => normalizedName.includes(k))) {
    size = 'Enterprise'
    industry = 'Global Tech & Services'
  } else if (KNOWN_MID_SIZE.some(k => normalizedName.includes(k))) {
    size = 'Mid-size'
    industry = 'Product & SaaS'
  }

  // Heuristic for hiring focus
  let hiringFocus = ''
  if (size === 'Enterprise') {
    hiringFocus = 'Strong emphasis on Data Structures & Algorithms (DSA), Core CS fundamentals (OS, DBMS, Networks), and clear communication. Aptitude tests are common round 1 filters.'
  } else if (size === 'Mid-size') {
    hiringFocus = 'Balanced focus on Problem Solving (DSA) and practical System Design/Low Level Design. Expect stack-specific questions and machine coding rounds.'
  } else {
    // Startup
    hiringFocus = 'Heavy focus on practical development skills (React, Node, etc.), rapid problem solving, and culture fit. They value "building" over pure theory. Expect take-home assignments or live debugging.'
  }

  return {
    name: companyName,
    industry,
    size,
    hiringFocus
  }
}
