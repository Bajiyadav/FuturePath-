export type ResumeSection =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "achievements";

export type CheckCategory = "contact" | "sections" | "content" | "skills";

export interface ResumeCheck {
  id: string;
  label: string;
  passed: boolean;
  weight: number;
  category: CheckCategory;
  detail?: string;
}

export interface ResumeAnalysis {
  score: number;
  wordCount: number;
  skillsFound: string[];
  sectionsFound: ResumeSection[];
  actionVerbCount: number;
  quantifiedCount: number;
  bulletCount: number;
  contact: {
    email: boolean;
    phone: boolean;
    linkedin: boolean;
    github: boolean;
    portfolio: boolean;
  };
  checks: ResumeCheck[];
  summary: {
    passed: number;
    failed: number;
    topPriorities: string[];
  };
}
