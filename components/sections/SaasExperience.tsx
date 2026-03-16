"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Building2,
  CreditCard,
  Activity,
  Users,
  Monitor,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { saasCapabilities } from "@/data/saas-capabilities";

const iconMap: Record<string, React.ElementType> = {
  BarChart3,
  Building2,
  CreditCard,
  Activity,
  Users,
  Monitor,
};

export function SaasExperience() {
  return (
    <section id="experience" className="py-[var(--section-padding)] relative">
      <div className="section-divider" />
      <Container className="pt-16">
        <SectionHeading
          title="SaaS Product Experience"
          subtitle="End-to-end experience building complex SaaS platforms and enterprise dashboards"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saasCapabilities.map((cap, i) => {
            const Icon = iconMap[cap.icon] || BarChart3;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card group rounded-2xl p-6"
              >
                <div className="mb-4 inline-flex rounded-xl bg-accent-primary/10 p-3 transition-all group-hover:bg-accent-primary/20 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.15)]">
                  <Icon
                    size={24}
                    className="text-accent-primary transition-colors group-hover:text-accent-secondary"
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                  {cap.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
