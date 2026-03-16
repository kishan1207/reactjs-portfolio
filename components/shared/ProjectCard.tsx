"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/lib/types";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/projects/${project.slug}`} className="group block">
        <div className="glass-card overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(124,58,237,0.12)]">
          {/* Thumbnail */}
          <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-surface to-background-secondary">
            <Image
              src={project.thumbnail}
              alt={`${project.title} — ${project.tagline}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={index < 3}
            />
            {/* Gradient overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            {/* Hover overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-accent-primary/20 backdrop-blur-[2px] opacity-0 transition-all duration-300 group-hover:opacity-100">
              <span className="flex items-center gap-1.5 rounded-full bg-background/80 px-4 py-2 text-sm font-medium text-foreground backdrop-blur-sm">
                View Case Study
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="p-5">
            <div className="flex items-center justify-between">
              <Badge variant="accent">
                {project.category.replace("-", " ")} · {project.year}
              </Badge>
              <ArrowUpRight
                size={16}
                className="text-foreground-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-primary"
              />
            </div>
            <h3 className="mt-3 text-lg font-semibold text-foreground">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-foreground-secondary line-clamp-2">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-medium text-foreground-muted"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 4 && (
                <span className="rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-medium text-foreground-muted">
                  +{project.techStack.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
