import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageTransition } from "@/components/shared/PageTransition";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse real-world projects by Kishan Khadela — SaaS dashboards, HRMS platforms, fintech tools, and creative marketplaces. Each project includes a detailed case study with architecture decisions and impact.",
  openGraph: {
    title: "Projects by Kishan Khadela — React.js Case Studies",
    description:
      "Real-world production projects including SaaS platforms, dashboards, and web applications built with React.js, Next.js, and TypeScript.",
  },
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <main className="pt-24">
        <section className="py-[var(--section-padding)] relative">
          <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
          <Container className="relative">
            <SectionHeading
              title="Projects"
              subtitle="Here's a look at some of the production applications I've built — each with a full case study"
            />

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <ProjectCard key={project.slug} project={project} index={i} />
              ))}
            </div>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
