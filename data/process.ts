import type { ProcessStep } from "@/lib/types";

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery",
    description: "Understanding your vision, goals, and technical requirements",
    details: [
      "Stakeholder interviews and requirement gathering",
      "User persona and journey mapping",
      "Technical feasibility assessment",
      "Competitive analysis and benchmarking",
    ],
  },
  {
    step: 2,
    title: "Planning",
    description: "Architecture design, tech stack selection, and project roadmap",
    details: [
      "System architecture and component design",
      "Tech stack evaluation and selection",
      "Sprint planning and milestone definition",
      "Risk assessment and mitigation strategy",
    ],
  },
  {
    step: 3,
    title: "Development",
    description: "Component-driven development with clean, testable code",
    details: [
      "Component-driven UI development",
      "API integration and state management",
      "Responsive design implementation",
      "Regular code reviews and refactoring",
    ],
  },
  {
    step: 4,
    title: "Testing",
    description: "Comprehensive testing across browsers, devices, and edge cases",
    details: [
      "Unit and integration testing",
      "Cross-browser and device testing",
      "Performance and accessibility audits",
      "User acceptance testing",
    ],
  },
  {
    step: 5,
    title: "Delivery",
    description: "Deployment, documentation, and ongoing optimization",
    details: [
      "CI/CD pipeline setup and deployment",
      "Performance monitoring and optimization",
      "Technical documentation and handoff",
      "Post-launch support and iterations",
    ],
  },
];
