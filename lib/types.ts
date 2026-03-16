export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problemStatement: string;
  solution: string;
  architectureOverview: string;
  keyFeatures: string[];
  responsibilities: string[];
  challengesSolved: string[];
  performanceOptimizations: string[];
  impact: string[];
  techStack: string[];
  category: "saas" | "dashboard" | "web-app" | "mobile" | "e-commerce";
  liveUrl?: string;
  githubUrl?: string;
  thumbnail: string;
  screenshots: string[];
  ogImage?: string;
  featured: boolean;
  year: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: "remote" | "hybrid" | "onsite";
  description: string;
  achievements: string[];
  techUsed: string[];
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "database" | "ui-library" | "tools";
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  details: string[];
}

export interface SaasCapability {
  title: string;
  description: string;
  icon: string;
}
