import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Target,
  Lightbulb,
  Layers,
  Trophy,
  Zap,
  CheckCircle,
  Briefcase,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageTransition } from "@/components/shared/PageTransition";
import Image from "next/image";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — Kishan Khadela | Case Study`,
      description: project.tagline,
      images: [{ url: project.ogImage ?? "/og-image.png" }],
    },
  };
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectCaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <PageTransition>
      <main className="pt-24">
        {/* Hero */}
        <section className="py-[var(--section-padding)] relative">
          <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
          <Container className="relative">
            {/* Back link */}
            <Button href="/projects" variant="ghost" size="sm" className="mb-8">
              <ArrowLeft size={14} />
              All Projects
            </Button>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="accent">
                {project.category.replace("-", " ").toUpperCase()}
              </Badge>
              <Badge>{project.year}</Badge>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground-secondary">
              {project.tagline}
            </p>

            {/* Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex gap-3">
              {project.liveUrl && project.liveUrl !== "#" && (
                <Button href={project.liveUrl} size="sm" external>
                  <ExternalLink size={14} />
                  Live Demo
                </Button>
              )}
              {project.githubUrl && project.githubUrl !== "#" && (
                <Button
                  href={project.githubUrl}
                  variant="secondary"
                  size="sm"
                  external
                >
                  <Github size={14} />
                  Source Code
                </Button>
              )}
            </div>

            {/* Hero Image */}
            <div className="mt-12 overflow-hidden rounded-2xl border border-glass-border">
              <div className="relative aspect-video">
                <Image
                  src={project.thumbnail}
                  alt={`${project.title} — ${project.tagline}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1100px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Project Overview */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <div className="grid gap-12 lg:grid-cols-2">
              <CaseStudyBlock
                icon={<Target size={20} />}
                title="The Problem"
                content={project.problemStatement}
              />
              <CaseStudyBlock
                icon={<Lightbulb size={20} />}
                title="The Solution"
                content={project.solution}
              />
            </div>
          </Container>
        </section>

        {/* Architecture */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <CaseStudyBlock
              icon={<Layers size={20} />}
              title="Architecture Overview"
              content={project.architectureOverview}
            />
          </Container>
        </section>

        {/* Key Features & Responsibilities */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-foreground">
                  <CheckCircle size={20} className="text-accent-primary" />
                  Key Features
                </h2>
                <ul className="space-y-3">
                  {project.keyFeatures.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-foreground-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-foreground">
                  <Briefcase size={20} className="text-accent-primary" />
                  My Responsibilities
                </h2>
                <ul className="space-y-3">
                  {project.responsibilities.map((r) => (
                    <li
                      key={r}
                      className="flex items-start gap-3 text-sm text-foreground-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Challenges & Performance */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-foreground">
                  <Zap size={20} className="text-accent-primary" />
                  Engineering Challenges Solved
                </h2>
                <ul className="space-y-3">
                  {project.challengesSolved.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-3 text-sm text-foreground-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-tertiary" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-foreground">
                  <Zap size={20} className="text-accent-secondary" />
                  Performance Optimizations
                </h2>
                <ul className="space-y-3">
                  {project.performanceOptimizations.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-sm text-foreground-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Impact */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <h2 className="mb-8 flex items-center gap-2 text-xl font-semibold text-foreground">
              <Trophy size={20} className="text-amber-400" />
              Impact & Results
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.impact.map((item) => (
                <div
                  key={item}
                  className="glass-card rounded-xl p-5 text-center"
                >
                  <p className="text-sm font-medium text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Navigation */}
        <section className="py-16">
          <div className="section-divider" />
          <Container className="pt-16">
            <div className="flex items-center justify-between">
              {prevProject ? (
                <Button
                  href={`/projects/${prevProject.slug}`}
                  variant="secondary"
                  size="sm"
                >
                  <ArrowLeft size={14} />
                  {prevProject.title}
                </Button>
              ) : (
                <div />
              )}
              {nextProject ? (
                <Button
                  href={`/projects/${nextProject.slug}`}
                  variant="secondary"
                  size="sm"
                >
                  {nextProject.title}
                  <ArrowRight size={14} />
                </Button>
              ) : (
                <div />
              )}
            </div>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}

function CaseStudyBlock({
  icon,
  title,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  content: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-foreground">
        <span className="text-accent-primary">{icon}</span>
        {title}
      </h2>
      <p className="text-sm leading-relaxed text-foreground-secondary">
        {content}
      </p>
    </div>
  );
}
