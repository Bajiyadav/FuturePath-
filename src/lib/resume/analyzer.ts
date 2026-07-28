import type { ResumeAnalysis, ResumeCheck, ResumeSection } from "./types";

const ACTION_VERBS = [
  "achieved", "architected", "authored", "automated", "boosted", "built",
  "collaborated", "created", "cut", "delivered", "deployed", "designed",
  "developed", "directed", "drove", "engineered", "enhanced", "established",
  "executed", "expanded", "generated", "implemented", "improved", "increased",
  "initiated", "launched", "led", "managed", "mentored", "migrated",
  "modernized", "negotiated", "optimized", "orchestrated", "organized",
  "owned", "pioneered", "planned", "produced", "programmed", "published",
  "reduced", "refactored", "researched", "resolved", "restructured",
  "scaled", "shipped", "spearheaded", "streamlined", "supported",
  "trained", "transformed", "translated", "tripled", "validated",
];

const SECTION_PATTERNS: Record<ResumeSection, RegExp> = {
  summary: /\b(summary|objective|profile|about)\b/i,
  experience: /\b(experience|employment|work history|professional experience)\b/i,
  education: /\b(education|academic|university|college|degree|bachelor|master|phd)\b/i,
  skills: /\b(skills|technologies|technical skills|core competencies|expertise)\b/i,
  projects: /\b(projects|portfolio|personal projects|side projects)\b/i,
  certifications: /\b(certifications|certificates|licenses|accreditations)\b/i,
  achievements: /\b(achievements|awards|honors|accomplishments)\b/i,
};

const TECH_KEYWORDS = [
  "javascript", "typescript", "python", "java", "go", "rust", "c++", "c#",
  "react", "next.js", "vue", "svelte", "angular", "node.js", "express",
  "django", "flask", "fastapi", "spring", "rails", "laravel",
  "postgresql", "mysql", "mongodb", "redis", "elasticsearch", "dynamodb",
  "aws", "gcp", "azure", "docker", "kubernetes", "terraform", "ansible",
  "git", "ci/cd", "jenkins", "github actions", "circleci",
  "machine learning", "deep learning", "tensorflow", "pytorch", "scikit-learn",
  "figma", "sketch", "adobe", "ux", "ui", "api", "rest", "graphql",
  "agile", "scrum", "kanban", "jira", "leadership", "communication",
];

export function analyzeResume(text: string): ResumeAnalysis {
  const normalized = text.replace(/\s+/g, " ").trim();
  const lower = normalized.toLowerCase();
  const words = normalized.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const checks: ResumeCheck[] = [];

  // --- Contact info ---
  const emailMatch = lower.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
  const phoneMatch = normalized.match(
    /(\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/
  );
  const linkedinMatch = lower.match(/linkedin\.com\/in\/[\w-]+/);
  const githubMatch = lower.match(/github\.com\/[\w-]+/);
  const portfolioMatch = lower.match(/https?:\/\/[\w.-]+\.[a-z]{2,}/);

  checks.push({
    id: "contact-email",
    label: "Email address present",
    passed: !!emailMatch,
    weight: 8,
    category: "contact",
  });
  checks.push({
    id: "contact-phone",
    label: "Phone number present",
    passed: !!phoneMatch,
    weight: 5,
    category: "contact",
  });
  checks.push({
    id: "contact-linkedin",
    label: "LinkedIn profile included",
    passed: !!linkedinMatch,
    weight: 7,
    category: "contact",
  });
  checks.push({
    id: "contact-github",
    label: "GitHub profile (or portfolio) included",
    passed: !!githubMatch || !!portfolioMatch,
    weight: 5,
    category: "contact",
  });

  // --- Sections ---
  const sectionsFound: ResumeSection[] = [];
  for (const [section, pattern] of Object.entries(SECTION_PATTERNS)) {
    if (pattern.test(normalized)) {
      sectionsFound.push(section as ResumeSection);
    }
  }

  const requiredSections: ResumeSection[] = [
    "summary", "experience", "education", "skills",
  ];
  const optionalSections: ResumeSection[] = [
    "projects", "certifications", "achievements",
  ];

  for (const section of requiredSections) {
    checks.push({
      id: `section-${section}`,
      label: `Has "${section}" section`,
      passed: sectionsFound.includes(section),
      weight: section === "experience" ? 12 : section === "skills" ? 10 : 6,
      category: "sections",
    });
  }
  for (const section of optionalSections) {
    if (sectionsFound.includes(section)) {
      checks.push({
        id: `section-${section}`,
        label: `Has "${section}" section (bonus)`,
        passed: true,
        weight: 3,
        category: "sections",
      });
    }
  }

  // --- Content quality ---
  const hasActionVerbs = ACTION_VERBS.some((verb) => {
    const re = new RegExp(`\\b${verb}\\b`, "i");
    return re.test(normalized);
  });
  const actionVerbCount = ACTION_VERBS.reduce((count, verb) => {
    const re = new RegExp(`\\b${verb}\\b`, "gi");
    const m = normalized.match(re);
    return count + (m ? m.length : 0);
  }, 0);

  checks.push({
    id: "content-action-verbs",
    label: "Uses strong action verbs",
    passed: hasActionVerbs,
    weight: 8,
    category: "content",
    detail: `Found ${actionVerbCount} action verb${actionVerbCount === 1 ? "" : "s"}`,
  });

  // Quantified achievements (numbers, %, $, etc.)
  const quantifiedMatches = normalized.match(/\b(\d+%|\$\d+|\d+\+|\d+ years?|\d+\s*-\s*\d+)/gi);
  const quantifiedCount = quantifiedMatches?.length ?? 0;

  checks.push({
    id: "content-quantified",
    label: "Includes quantified achievements",
    passed: quantifiedCount >= 3,
    weight: 10,
    category: "content",
    detail: `Found ${quantifiedCount} quantified metric${quantifiedCount === 1 ? "" : "s"}`,
  });

  // Bullet points
  const bulletCount = (normalized.match(/[•·●○▪◦\-*]\s/g) ?? []).length;

  checks.push({
    id: "content-bullets",
    label: "Uses bullet points for readability",
    passed: bulletCount >= 5,
    weight: 5,
    category: "content",
    detail: `Found ${bulletCount} bullet${bulletCount === 1 ? "" : "s"}`,
  });

  // Word count
  const idealLength = wordCount >= 300 && wordCount <= 800;
  const tooShort = wordCount < 200;
  const tooLong = wordCount > 1200;

  checks.push({
    id: "content-length",
    label: "Length is appropriate (300–800 words ideal)",
    passed: idealLength,
    weight: 6,
    category: "content",
    detail: tooShort
      ? `Too short (${wordCount} words)`
      : tooLong
      ? `Too long (${wordCount} words)`
      : `${wordCount} words`,
  });

  // --- Skills ---
  const skillsFound = TECH_KEYWORDS.filter((k) => lower.includes(k));
  const skillCount = skillsFound.length;

  checks.push({
    id: "skills-count",
    label: "Lists relevant skills (10+ recommended)",
    passed: skillCount >= 10,
    weight: 8,
    category: "skills",
    detail: `Found ${skillCount} recognized skill${skillCount === 1 ? "" : "s"}`,
  });

  // --- Compute score ---
  const totalWeight = checks.reduce((sum, c) => sum + c.weight, 0);
  const earnedWeight = checks.reduce(
    (sum, c) => sum + (c.passed ? c.weight : 0),
    0
  );
  const score = Math.round((earnedWeight / totalWeight) * 100);

  // --- Generate summary ---
  const passed = checks.filter((c) => c.passed).length;
  const failed = checks.filter((c) => !c.passed);
  const topPriorities = failed
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map((c) => c.label);

  return {
    score,
    wordCount,
    skillsFound: skillsFound.slice(0, 20),
    sectionsFound,
    actionVerbCount,
    quantifiedCount,
    bulletCount,
    contact: {
      email: !!emailMatch,
      phone: !!phoneMatch,
      linkedin: !!linkedinMatch,
      github: !!githubMatch,
      portfolio: !!portfolioMatch,
    },
    checks,
    summary: {
      passed,
      failed: checks.length - passed,
      topPriorities,
    },
  };
}
