"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section className="py-[var(--section-padding)] relative">
      <div className="section-divider" />
      <Container className="pt-16">
        <SectionHeading
          title="How I Work"
          subtitle="A structured, transparent process that ensures quality delivery every time"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card group rounded-2xl p-6 text-center"
            >
              {/* Step Number */}
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary text-lg font-bold text-white shadow-[0_0_20px_rgba(124,58,237,0.2)]">
                {String(step.step).padStart(2, "0")}
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-foreground-secondary">
                {step.description}
              </p>

              {/* Details on hover — visible on larger screens */}
              <ul className="mt-4 space-y-1 text-left">
                {step.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2 text-xs text-foreground-muted"
                  >
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent-primary" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
