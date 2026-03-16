"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills, skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>("frontend");

  const filtered = skills.filter((s) => s.category === activeCategory);

  return (
    <section id="tech-stack" className="py-[var(--section-padding)] relative">
      <div className="section-divider" />
      <Container className="pt-16">
        <SectionHeading
          title="Tech Stack"
          subtitle="Technologies I use to build scalable, production-ready applications"
        />

        {/* Category Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {skillCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 cursor-pointer",
                activeCategory === cat.key
                  ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-[0_0_20px_rgba(124,58,237,0.25)]"
                  : "glass text-foreground-secondary hover:text-foreground hover:border-border-hover"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          <AnimatePresence mode="wait">
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="glass-card flex items-center gap-3 rounded-xl p-4"
              >
                <div className="h-2 w-2 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
                <span className="text-sm font-medium text-foreground">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
