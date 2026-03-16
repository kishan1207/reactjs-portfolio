import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { SaasExperience } from "@/components/sections/SaasExperience";
import { Process } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { siteConfig } from "@/config/site";

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.name,
    jobTitle: siteConfig.author.role,
    url: siteConfig.url,
    email: `mailto:${siteConfig.links.email}`,
    image: `${siteConfig.url}/og-image.png`,
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "SaaS Dashboard Development",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Tailwind CSS",
      "Material UI",
      "REST API Integration",
      "Responsive Web Design",
    ],
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Dr. Subhash Technical Campus, Junagadh",
    },
    worksFor: {
      "@type": "Organization",
      name: "NinjaTech",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What technologies does Kishan Khadela specialize in?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kishan Khadela specializes in React.js, Next.js, TypeScript, Redux Toolkit, Tailwind CSS, Material UI, and Node.js. He has hands-on experience building scalable SaaS dashboards, enterprise web applications, and responsive user interfaces for global teams.",
        },
      },
      {
        "@type": "Question",
        name: "Is Kishan Khadela available for remote work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Kishan is available for remote roles and freelance projects. Based in Ahmedabad, India, he has experience collaborating with distributed teams across US, UK, and European timezones using Agile workflows.",
        },
      },
      {
        "@type": "Question",
        name: "What kind of projects has Kishan Khadela worked on?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kishan has built production-grade SaaS platforms, HRMS systems, financial dashboards with QuickBooks integration, payment alert systems, art marketplace platforms, and ad creative management tools. His projects serve thousands of users with real-time data, multi-tenant architecture, and optimized performance.",
        },
      },
      {
        "@type": "Question",
        name: "How many years of experience does Kishan Khadela have?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kishan has 5+ years of professional frontend development experience. He has worked at NinjaTech as Sr. Software Developer (2025-Present), TechCompose Solutions as React.js Developer (2022-2025), and Elsner Technologies as Jr. React.js Developer (2021-2022).",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personSchema, websiteSchema, faqSchema]),
        }}
      />
      <main>
        <Hero />
        <About />
        <TechStack />
        <FeaturedProjects />
        <SaasExperience />
        <Process />
        <ContactCTA />
      </main>
    </>
  );
}
