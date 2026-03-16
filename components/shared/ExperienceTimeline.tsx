"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { experiences } from "@/data/experience";

export function ExperienceTimeline() {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent-primary/50 via-accent-secondary/30 to-transparent md:left-1/2 md:-translate-x-px" />

      <div className="space-y-12">
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className={`relative flex flex-col md:flex-row ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline dot */}
            <div className="absolute left-4 top-0 z-10 md:left-1/2 md:-translate-x-1/2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background border-2 border-accent-primary shadow-[0_0_12px_rgba(124,58,237,0.3)]">
                <Briefcase size={14} className="text-accent-primary" />
              </div>
            </div>

            {/* Content */}
            <div
              className={`ml-14 md:ml-0 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-12" : "md:pl-12"
              }`}
            >
              <div className="glass-card rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="accent">{exp.period}</Badge>
                  <Badge>
                    <MapPin size={10} />
                    {exp.type}
                  </Badge>
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {exp.role}
                </h3>
                <p className="text-sm text-accent-secondary font-medium">
                  {exp.company} · {exp.location}
                </p>
                <p className="mt-3 text-sm text-foreground-secondary leading-relaxed">
                  {exp.description}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {exp.achievements.map((a) => (
                    <li
                      key={a}
                      className="flex items-start gap-2 text-xs text-foreground-muted"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary" />
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.techUsed.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-medium text-foreground-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
