"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-[var(--section-padding)] relative">
      <div className="section-divider" />
      <Container className="pt-16">
        <SectionHeading
          title="Featured Projects"
          subtitle="Production applications I've architected and built from the ground up"
        />

        <div className="space-y-20">
          {featuredProjects.slice(0, 4).map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center"
            >
              {/* Project Image */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  <div className="glass-card relative overflow-hidden rounded-2xl p-1">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-surface to-background-secondary">
                      <Image
                        src={project.thumbnail}
                        alt={`${project.title} — ${project.tagline}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        priority={index < 2}
                      />
                      {/* Hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-t from-accent-primary/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </div>
                </Link>
              </div>

              {/* Project Info */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <Badge variant="accent" className="mb-4">
                  {project.category.replace("-", " ").toUpperCase()} —{" "}
                  {project.year}
                </Badge>

                <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-foreground-secondary leading-relaxed">
                  {project.description}
                </p>

                {/* Key Impact */}
                <ul className="mt-4 space-y-2">
                  {project.impact.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-foreground-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                {/* View Case Study */}
                <div className="mt-6">
                  <Button
                    href={`/projects/${project.slug}`}
                    variant="secondary"
                    size="sm"
                  >
                    View Case Study
                    <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button href="/projects" variant="secondary">
            View All Projects
            <ArrowRight size={16} />
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
