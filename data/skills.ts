import type { Skill } from "@/lib/types";

export const skills: Skill[] = [
  // Programming Languages & Web
  { name: "JavaScript", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS3", category: "frontend" },
  { name: "jQuery", category: "frontend" },
  { name: "Ajax", category: "frontend" },

  // Frameworks / Libraries
  { name: "React.js", category: "frontend" },
  { name: "React Hooks", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Redux", category: "frontend" },
  { name: "Redux Toolkit", category: "frontend" },
  { name: "Redux Saga", category: "frontend" },
  { name: "Flux", category: "frontend" },
  { name: "React Router", category: "frontend" },
  { name: "Webpack", category: "frontend" },

  // UI Libraries
  { name: "Material UI", category: "ui-library" },
  { name: "Chakra UI", category: "ui-library" },
  { name: "Tailwind CSS", category: "ui-library" },
  { name: "Bootstrap", category: "ui-library" },
  { name: "Styled Components", category: "ui-library" },
  { name: "Flowbite UI", category: "ui-library" },

  // Integration & Deployment
  { name: "RESTful API Integration", category: "backend" },
  { name: "Payment Gateway Integrations", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "JSON Web Token (JWT)", category: "backend" },
  { name: "Mongoose", category: "backend" },
  { name: "Firebase Hosting", category: "backend" },
  { name: "CI/CD Pipelines", category: "backend" },
  { name: "AWS (EC2)", category: "backend" },
  { name: "Digital Ocean", category: "backend" },

  // Version Control & Project Management
  { name: "GitHub", category: "tools" },
  { name: "GitLab", category: "tools" },
  { name: "BitBucket", category: "tools" },
  { name: "Jira", category: "tools" },
  { name: "Asana", category: "tools" },
  { name: "Slack", category: "tools" },

  // Databases
  { name: "Firebase Firestore", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "PostgreSQL", category: "database" },
];

export const skillCategories = [
  { key: "frontend", label: "Languages & Frameworks" },
  { key: "ui-library", label: "UI Libraries" },
  { key: "backend", label: "Integration & Deployment" },
  { key: "database", label: "Databases" },
  { key: "tools", label: "Version Control & Tools" },
] as const;
