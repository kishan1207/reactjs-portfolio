import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "creative-canvas",
    title: "CreativeCanvas",
    tagline:
      "Platform for showcasing and selling artwork with social features",
    description:
      "A platform for showcasing and selling artwork, with features like likes, comments, and private messaging, similar to Instagram. Admins can manage users, artworks, and CMS pages. Built with Firebase Firestore for real-time data storage and Firebase Auth for secure authentication.",
    problemStatement:
      "Artists and art enthusiasts lacked a dedicated platform to showcase artwork, engage with a community, and manage sales — relying on generic social media platforms that didn't provide admin tools, CMS management, or art-specific features.",
    solution:
      "Created a dedicated art platform with social features (likes, comments, private messaging), admin tools for managing users and artworks, CMS page management, Firebase Firestore for real-time data, and Firebase Auth for secure authentication.",
    architectureOverview:
      "React.js with Next.js for SSR and SEO, Bootstrap for responsive layout design, Firebase Firestore for real-time data storage, and Firebase Auth for authentication and authorization.",
    keyFeatures: [
      "Artwork showcase with social interactions (likes, comments)",
      "Private messaging between artists and buyers",
      "Admin panel for user, artwork, and CMS page management",
      "Real-time data storage with Firebase Firestore",
      "Secure authentication and authorization with Firebase Auth",
      "Responsive UI design with Bootstrap",
    ],
    responsibilities: [
      "Designed and developed the frontend functionality",
      "Developed interactive features such as like, comment, and private messaging",
      "Integrated Firebase Firestore as the backend for real-time data storage",
      "Ensured a clean and responsive UI using Bootstrap for fast layout design",
      "Worked closely with the backend team for the user management system and artwork management",
      "Implemented secure authentication and authorization using Firebase Auth",
      "Conducted extensive UI testing for bug fixes and cross-browser compatibility",
    ],
    challengesSolved: [
      "Integrated Firebase Firestore for real-time data synchronization",
      "Built Instagram-like social features within a custom platform",
      "Implemented secure admin workflows for content management",
      "Ensured cross-browser compatibility through extensive UI testing",
    ],
    performanceOptimizations: [
      "Clean and responsive UI using Bootstrap for fast layout design",
      "Firebase Firestore real-time listeners for instant data updates",
      "Optimized image loading for artwork showcase pages",
      "Cross-browser compatibility testing for consistent experience",
    ],
    impact: [
      "Dedicated platform for artists to showcase and sell work",
      "Social engagement features driving community interaction",
      "Admin tools for efficient platform management",
      "Real-time data sync for seamless user experience",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "Bootstrap",
      "Firebase",
      "Firestore",
    ],
    category: "web-app",
    liveUrl: "#",
    githubUrl: "#",
    thumbnail: "/images/projects/creative-canvas.png",
    screenshots: [],
    featured: true,
    year: "2022",
  },
  {
    slug: "due-alert",
    title: "DueAlert",
    tagline:
      "Alert system for credit card, mortgage, and student loan dues",
    description:
      "A system designed to send alerts for upcoming credit card, mortgage, and student loan dues, helping users stay on top of their financial obligations with timely reminders and a user-friendly dashboard.",
    problemStatement:
      "Users frequently missed payment deadlines for credit cards, mortgages, and student loans due to lack of a centralized, timely alert system — leading to late fees, credit score damage, and financial stress.",
    solution:
      "Developed an alert notification system with timely reminders for upcoming financial dues, a user-friendly dashboard for managing payment schedules, and backend integration with Node.js and MongoDB for reliable data management and notification delivery.",
    architectureOverview:
      "React.js with Next.js and TypeScript frontend for type-safe development, Node.js backend with MongoDB for flexible data storage, and a notification system for timely payment reminders.",
    keyFeatures: [
      "Alert notification system for upcoming payment dues",
      "Credit card, mortgage, and student loan tracking",
      "User-friendly dashboard for payment management",
      "Timely reminders to prevent missed payments",
      "Intuitive notification display and management",
      "Visually appealing and functional financial dashboard",
    ],
    responsibilities: [
      "Developed the alert notification system, allowing users to receive timely reminders",
      "Implemented the back-end functionality using Node.js and integrated MongoDB for data management",
      "Ensured that notifications were displayed in a user-friendly and intuitive manner",
      "Coordinated with the design team to implement a visually appealing and functional dashboard",
    ],
    challengesSolved: [
      "Built reliable notification scheduling for multiple payment types",
      "Implemented flexible data schema for diverse financial obligations",
      "Designed intuitive dashboard UX for non-technical users",
      "Ensured notification delivery reliability across channels",
    ],
    performanceOptimizations: [
      "Efficient notification scheduling and delivery",
      "Optimized dashboard rendering for payment data",
      "Type-safe development with TypeScript reducing runtime errors",
      "Streamlined MongoDB queries for fast data retrieval",
    ],
    impact: [
      "Helped users stay on top of financial obligations",
      "Reduced missed payment deadlines through timely alerts",
      "User-friendly dashboard for managing multiple payment types",
      "Reliable notification system for financial due dates",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
    ],
    category: "web-app",
    liveUrl: "#",
    githubUrl: "#",
    thumbnail: "/images/projects/due-alert.avif",
    screenshots: [],
    featured: true,
    year: "2023",
  },
  {
    slug: "denta-ledger",
    title: "DentaLedger",
    tagline:
      "Financial management tool for dentists with QuickBooks integration",
    description:
      "A financial management tool that helps dentists track income and expenses, integrated with QuickBooks for seamless financial analysis. Features advanced data analytics dashboards providing financial insights and actionable intelligence for dental practices.",
    problemStatement:
      "Dentists lacked a dedicated financial management tool to track practice income and expenses, relying on generic accounting software that didn't provide industry-specific insights or easy integration with their existing QuickBooks workflows.",
    solution:
      "Designed and developed a financial tracking dashboard specifically for dental practices, with QuickBooks API integration for seamless data syncing, income/expense tracking with detailed charts and graphs, and data visualization tools for actionable financial insights.",
    architectureOverview:
      "React.js frontend with custom CSS for brand-specific design, Node.js backend with PostgreSQL for financial data storage, QuickBooks API integration for data syncing, and chart-based visualization components.",
    keyFeatures: [
      "Financial tracking dashboard for income and expense management",
      "QuickBooks API integration for seamless financial data syncing",
      "Data visualization tools with charts and graphs",
      "Income/expense tracking with detailed category breakdowns",
      "Financial health insights for dental practices",
      "Advanced analytics dashboard for actionable intelligence",
    ],
    responsibilities: [
      "Designed and developed the financial tracking dashboard, allowing dentists to easily manage and visualize their income and expenses",
      "Integrated the QuickBooks API for seamless syncing of financial data",
      "Developed data visualization tools to provide insights into the financial health of the practice",
      "Implemented income/expense tracking features with detailed charts and graphs",
      "Optimized frontend performance for faster data loading and improved user experience",
    ],
    challengesSolved: [
      "Integrated QuickBooks API handling complex OAuth and data sync flows",
      "Built performant data visualizations for large financial datasets",
      "Designed intuitive UX for non-technical dental practitioners",
      "Created responsive dashboard layouts for desktop and tablet use",
    ],
    performanceOptimizations: [
      "Optimized frontend performance for faster data loading",
      "Efficient chart rendering for large financial datasets",
      "Lazy-loaded dashboard components for improved initial load",
      "Cached API responses for frequently accessed financial data",
    ],
    impact: [
      "Streamlined financial management for dental practices",
      "Automated QuickBooks data syncing eliminating manual entry",
      "Provided actionable financial intelligence for business decisions",
      "Improved user experience for financial tracking workflows",
    ],
    techStack: [
      "React.js",
      "Custom CSS",
      "Node.js",
      "PostgreSQL",
    ],
    category: "dashboard",
    liveUrl: "#",
    githubUrl: "#",
    thumbnail: "/images/projects/denta-ledger.avif",
    screenshots: [],
    featured: true,
    year: "2023",
  },
  {
    slug: "workpulse-hrms",
    title: "WorkPulse HRMS",
    tagline:
      "Comprehensive SaaS-first HRMS with multi-tenant scalability",
    description:
      "A comprehensive HRMS system designed with a SaaS-first approach, enabling multi-tenant scalability so the platform can be offered to multiple organizations. Used for employee management, attendance tracking, leave management, and project task tracking with detailed work logs.",
    problemStatement:
      "Organizations needed a unified HR platform for employee management, attendance, leave, and project task tracking — but existing solutions were either too expensive, too rigid, or couldn't support multi-tenant scalability for resale to other businesses.",
    solution:
      "Built a SaaS-first HRMS with reusable React components, optimized UI/UX for enterprise use, multi-tenant architecture, and comprehensive modules for employee management, attendance tracking, leave management, and project task tracking with detailed work logs.",
    architectureOverview:
      "React.js frontend with Material UI for consistent enterprise design, Node.js backend with PostgreSQL for relational data, CI/CD pipelines for deployment, and Firebase hosting for delivery.",
    keyFeatures: [
      "Multi-tenant SaaS architecture for scalability",
      "Employee management with detailed profiles",
      "Attendance tracking and leave management",
      "Project task tracking with work logs",
      "Leave application and approval workflows",
      "Work hour logging and project tracking",
      "Reusable React component library for consistency",
    ],
    responsibilities: [
      "Led the frontend development and collaborated with backend teams to design an effective architecture for scalability",
      "Implemented features like employee management, attendance tracking, leave management, and task management",
      "Developed reusable React components to maintain consistency across the application",
      "Optimized UI for seamless user experience, ensuring it is responsive and accessible on all devices",
      "Worked with the team on deploying the system using CI/CD pipelines and Firebase hosting",
    ],
    challengesSolved: [
      "Designed scalable multi-tenant architecture for resale to multiple organizations",
      "Built reusable component library maintaining consistency across complex modules",
      "Implemented responsive enterprise UI accessible on all devices",
      "Integrated CI/CD pipelines for streamlined development and deployment",
    ],
    performanceOptimizations: [
      "Optimized UI for seamless user experience across devices",
      "Reusable component architecture reducing code duplication",
      "Efficient state management for complex form workflows",
      "CI/CD pipeline integration for fast iterations",
    ],
    impact: [
      "SaaS-ready platform designed for multi-organization deployment",
      "Streamlined HR operations for employee management",
      "Reduced manual attendance and leave tracking processes",
      "Enterprise-grade UI/UX for daily business use",
    ],
    techStack: [
      "React.js",
      "Material UI",
      "Node.js",
      "PostgreSQL",
    ],
    category: "saas",
    liveUrl: "#",
    githubUrl: "#",
    thumbnail: "/images/projects/workpulse-hrms.png",
    screenshots: [],
    featured: true,
    year: "2024",
  },
  {
    slug: "advault",
    title: "AdVault",
    tagline:
      "SaaS platform for marketers to collect, organize, and collaborate on ad inspiration",
    description:
      "A SaaS tool built for marketers and content creators to collect, organize, and collaborate on ad inspiration from platforms like Facebook and Instagram. Supports multi-user collaboration and scalable content management with a Chrome Extension for saving ads directly from social platforms.",
    problemStatement:
      "Marketers and content creators had no efficient way to save, organize, and collaborate on ad inspiration from Facebook and Instagram — relying on scattered bookmarks, screenshots, and manual spreadsheets that were impossible to search or share across teams.",
    solution:
      "Designed and developed a responsive SaaS dashboard with custom tagging, brand grouping, Chrome Extension integration for saving ads directly from social platforms, advanced search and filtering, and real-time team collaboration powered by Pusher.",
    architectureOverview:
      "React.js with TypeScript frontend, Redux Toolkit and Redux Saga for complex state management, Node.js backend with MongoDB, Pusher for real-time notifications, and a Chrome Extension for ad collection from Facebook and Instagram.",
    keyFeatures: [
      "Responsive dashboard for managing and organizing ad creatives",
      "Custom tagging and brand grouping system",
      "Chrome Extension to save ads directly from Facebook and Instagram",
      "Advanced search and filtering to quickly locate saved ads",
      "Real-time notifications using Pusher",
      "Upload ad creatives, generate video captions and transcripts",
      "Content organization modules for marketing teams",
    ],
    responsibilities: [
      "Designed and developed a responsive dashboard for managing and organizing ad creatives with custom tagging and brand grouping",
      "Integrated a Chrome Extension feature to save ads directly from Facebook and Instagram",
      "Implemented advanced search and filtering functionalities to quickly locate saved ads",
      "Built real-time notifications features using Pusher",
      "Developed modules for uploading ad creatives, generating video captions and transcripts, and organizing content for marketing teams",
      "Optimized performance across frontend components for smoother user interactions and faster rendering",
    ],
    challengesSolved: [
      "Built efficient Chrome Extension integration with cross-origin data sync",
      "Implemented complex state management with Redux Toolkit and Redux Saga",
      "Optimized rendering performance for large collections of ad creatives",
      "Designed scalable tagging and grouping architecture for multi-team use",
    ],
    performanceOptimizations: [
      "Optimized frontend components for smoother interactions and faster rendering",
      "Lazy-loaded image-heavy ad creative collections",
      "Implemented efficient search indexing for instant filtering",
      "Reduced bundle size through code splitting and tree shaking",
    ],
    impact: [
      "Enabled marketers to save and organize ads 10x faster",
      "Multi-user collaboration across marketing teams",
      "Scalable SaaS architecture supporting growing user base",
      "Streamlined content workflow for marketing teams",
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Redux Saga",
      "Tailwind CSS",
      "Material UI",
      "Styled Components",
      "Node.js",
      "MongoDB",
    ],
    category: "saas",
    liveUrl: "#",
    githubUrl: "#",
    thumbnail: "/images/projects/advault.png",
    screenshots: [],
    featured: true,
    year: "2024",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
