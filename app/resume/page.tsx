import type { Metadata } from "next";
import {
  Download,
  GraduationCap,
  Award,
  Code2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageTransition } from "@/components/shared/PageTransition";
import { ExperienceTimeline } from "@/components/shared/ExperienceTimeline";
import { skills, skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Kishan Khadela's professional resume — Senior Frontend Engineer with 5+ years of experience in React.js, Next.js, TypeScript, and SaaS platforms.",
  openGraph: {
    title: "Resume — Kishan Khadela | Senior Frontend Engineer",
    description:
      "5+ years building production React.js and Next.js applications for SaaS companies.",
  },
};

const certifications = [
  "Advanced React Patterns & Performance",
  "TypeScript for Enterprise Applications",
  "System Design for Frontend Engineers",
  "AWS Cloud Practitioner Fundamentals",
];

export default function ResumePage() {
  return (
    <PageTransition>
      <main className="pt-24">
        {/* Header */}
        <section className="py-[var(--section-padding)] relative">
          <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
          <Container className="relative">
            <div className="flex flex-col items-center text-center">
              <SectionHeading
                title="Resume"
                subtitle="Senior Frontend Engineer — 5+ years of experience building scalable web applications"
              />
              <Button href="/resume/kishan-resume.html" size="lg" external>
                <Download size={18} />
                Download PDF Resume
              </Button>
            </div>
          </Container>
        </section>

        {/* Summary */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <div className="glass-card mx-auto max-w-3xl rounded-2xl p-8 text-center">
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Professional Summary
              </h2>
              <p className="text-foreground-secondary leading-relaxed">
                Frontend engineer with 5+ years of experience building
                production web applications that people rely on every day. I
                specialize in React.js, Next.js, and TypeScript — creating
                responsive, performant interfaces for SaaS platforms, analytics
                dashboards, and enterprise tools. I enjoy collaborating with
                cross-functional teams, integrating REST APIs and third-party
                services, and writing clean code that scales with the business.
              </p>
            </div>
          </Container>
        </section>

        {/* Experience */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <SectionHeading
              title="Work Experience"
              subtitle="Professional career timeline"
            />
            <ExperienceTimeline />
          </Container>
        </section>

        {/* Skills Grid */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <SectionHeading
              title="Technical Skills"
              subtitle="Technologies and tools I work with"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skillCategories.map((cat) => {
                const categorySkills = skills.filter(
                  (s) => s.category === cat.key
                );
                return (
                  <div key={cat.key} className="glass-card rounded-2xl p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <Code2 size={16} className="text-accent-primary" />
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground-muted">
                        {cat.label}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {categorySkills.map((s) => (
                        <Badge key={s.name} variant="default">
                          {s.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Education & Certifications */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Education */}
              <div className="glass-card rounded-2xl p-6">
                <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-foreground">
                  <GraduationCap size={20} className="text-accent-primary" />
                  Education
                </h2>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Bachelor of Engineering — Information Technology
                  </h3>
                  <p className="text-sm text-accent-secondary font-medium">
                    Dr. Subhash Technical Campus, Junagadh
                  </p>
                  <p className="mt-1 text-sm text-foreground-muted">
                    Jun 2016 — Jun 2019 | Grade: First Class
                  </p>
                  <p className="mt-1 text-sm text-foreground-muted">
                    Strong foundation in data structures, algorithms, databases,
                    and software engineering principles.
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div className="glass-card rounded-2xl p-6">
                <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-foreground">
                  <Award size={20} className="text-accent-primary" />
                  Certifications & Courses
                </h2>
                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li
                      key={cert}
                      className="flex items-start gap-2 text-sm text-foreground-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16 text-center">
            <h2 className="text-2xl font-bold text-foreground">
              Interested in working together?
            </h2>
            <p className="mt-2 text-foreground-secondary">
              Download my full resume or get in touch directly.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <Button href="/resume/kishan-resume.html" external>
                <Download size={16} />
                Download Resume
              </Button>
              <Button href="/contact" variant="secondary">
                Contact Me
              </Button>
            </div>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
