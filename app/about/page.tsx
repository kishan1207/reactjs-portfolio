import type { Metadata } from "next";
import { GraduationCap, Globe, Code2, Briefcase } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ExperienceTimeline } from "@/components/shared/ExperienceTimeline";
import { PageTransition } from "@/components/shared/PageTransition";
import { skills, skillCategories } from "@/data/skills";
import { Download } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Kishan Khadela — a Senior Frontend Engineer from Ahmedabad, India with 4+ years of experience building production React.js, Next.js, and TypeScript applications for SaaS companies worldwide.",
  openGraph: {
    title: "About Kishan Khadela — Senior Frontend Engineer",
    description:
      "4+ years building scalable React.js and Next.js web applications for SaaS companies. Currently at NinjaTech. Available for remote roles.",
  },
};

const highlights = [
  {
    icon: Code2,
    title: "4+ Years Building Production Apps",
    description:
      "From startup MVPs to enterprise dashboards, I've delivered 20+ production applications used by thousands of users worldwide.",
  },
  {
    icon: Briefcase,
    title: "SaaS & Dashboard Specialist",
    description:
      "Deep expertise in multi-tenant architecture, real-time data visualization, role-based access control, and subscription billing.",
  },
  {
    icon: Globe,
    title: "Remote-First Workflow",
    description:
      "Experienced working with distributed teams across US, UK, and Europe. Clear communication, async-friendly, and timezone-flexible.",
  },
  {
    icon: GraduationCap,
    title: "BE in Information Technology",
    description:
      "Strong foundation in computer science, data structures, algorithms, and system design that informs my engineering approach.",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="pt-24">
        {/* Hero */}
        <section className="py-[var(--section-padding)] relative">
          <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
          <Container className="relative">
            <SectionHeading
              title="About Me"
              subtitle="Senior Frontend Engineer passionate about building scalable SaaS products and exceptional user experiences"
            />

            {/* Bio */}
            <div className="mx-auto max-w-3xl space-y-5 text-center text-foreground-secondary leading-relaxed">
              <p>
                Hey there! I&apos;m{" "}
                <strong className="text-foreground">Kishan Khadela</strong>, a
                frontend engineer based in Ahmedabad, India. For the past 4+
                years, I&apos;ve been building web applications that people
                actually enjoy using — with a focus on{" "}
                <strong className="text-foreground">React.js</strong>,{" "}
                <strong className="text-foreground">Next.js</strong>, and{" "}
                <strong className="text-foreground">TypeScript</strong>.
              </p>
              <p>
                What I love most about frontend development is the challenge of
                turning complex requirements into simple, intuitive experiences.
                Whether it&apos;s a{" "}
                <strong className="text-foreground">SaaS dashboard</strong>{" "}
                handling thousands of data points or a multi-tenant platform
                with role-based access — I focus on making it fast, accessible,
                and maintainable.
              </p>
              <p>
                Day to day, I work with{" "}
                <strong className="text-foreground">REST APIs</strong>,
                state management tools like Redux Toolkit, and UI libraries
                including{" "}
                <strong className="text-foreground">Material UI</strong>,{" "}
                <strong className="text-foreground">Tailwind CSS</strong>, and{" "}
                <strong className="text-foreground">Bootstrap</strong>. I&apos;m
                also comfortable with deployment workflows — Firebase hosting,
                CI/CD pipelines, and version control with Git.
              </p>
              <p>
                Currently, I&apos;m a Sr. Software Developer at{" "}
                <strong className="text-foreground">NinjaTech</strong>, where I
                design and build scalable React components for production web
                applications. I&apos;m always open to interesting projects and
                opportunities to collaborate with global teams.
              </p>
            </div>

            {/* Download Resume CTA */}
            <div className="mt-8 text-center">
              <Button href="/resume/kishan-resume.pdf" download size="lg">
                <Download size={18} />
                Download Resume
              </Button>
            </div>
          </Container>
        </section>

        {/* Highlights */}
        <section className="py-[var(--section-padding)]">
          <div className="section-divider" />
          <Container className="pt-16">
            <div className="grid gap-6 sm:grid-cols-2">
              {highlights.map((h) => (
                <div key={h.title} className="glass-card rounded-2xl p-6">
                  <div className="mb-4 inline-flex rounded-xl bg-accent-primary/10 p-3">
                    <h.icon size={22} className="text-accent-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {h.title}
                  </h3>
                  <p className="mt-2 text-sm text-foreground-secondary leading-relaxed">
                    {h.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Experience Timeline */}
        <section className="py-[var(--section-padding)]">
          <div className="section-divider" />
          <Container className="pt-16">
            <SectionHeading
              title="Experience"
              subtitle="My professional journey building web applications"
            />
            <ExperienceTimeline />
          </Container>
        </section>

        {/* Skills Overview */}
        <section className="py-[var(--section-padding)]">
          <div className="section-divider" />
          <Container className="pt-16">
            <SectionHeading
              title="Skills & Technologies"
              subtitle="The tools and technologies I use daily"
            />
            <div className="space-y-8">
              {skillCategories.map((cat) => (
                <div key={cat.key}>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground-muted">
                    {cat.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills
                      .filter((s) => s.category === cat.key)
                      .map((s) => (
                        <Badge key={s.name} variant="default">
                          {s.name}
                        </Badge>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
