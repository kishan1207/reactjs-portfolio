"use client";

import { motion } from "framer-motion";
import { MapPin, Briefcase, Target, Globe } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const infoCards = [
  {
    icon: MapPin,
    label: "Location",
    value: "Ahmedabad, India",
  },
  {
    icon: Briefcase,
    label: "Experience",
    value: "5+ Years",
  },
  {
    icon: Target,
    label: "Specialization",
    value: "SaaS & Dashboards",
  },
  {
    icon: Globe,
    label: "Availability",
    value: "US / UK / EU Timezones",
  },
];

export function About() {
  return (
    <section id="about" className="py-[var(--section-padding)] relative">
      <div className="section-divider" />
      <Container className="pt-16">
        <SectionHeading
          title="About Me"
          subtitle="Turning complex business requirements into elegant, performant web applications"
        />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-5 text-foreground-secondary leading-relaxed"
          >
            <p>
              Hi, I&apos;m Kishan — a frontend engineer who genuinely enjoys
              building things that people use every day. Over the past 5+ years,
              I&apos;ve focused on{" "}
              <strong className="text-foreground">React.js</strong>,{" "}
              <strong className="text-foreground">Next.js</strong>, and{" "}
              <strong className="text-foreground">TypeScript</strong> to create
              web applications that are fast, reliable, and easy to maintain.
            </p>
            <p>
              Most of my work involves building{" "}
              <strong className="text-foreground">SaaS platforms</strong> and
              data-rich dashboards where performance really matters. I care about
              writing clean code, creating intuitive interfaces, and making sure
              the apps I build can scale as the business grows.
            </p>
            <p>
              I&apos;m comfortable working with{" "}
              <strong className="text-foreground">REST APIs</strong>,
              third-party integrations, and UI libraries like{" "}
              <strong className="text-foreground">Material UI</strong>,{" "}
              <strong className="text-foreground">Tailwind CSS</strong>, and{" "}
              <strong className="text-foreground">Bootstrap</strong>. I also
              have hands-on experience with deployment workflows including
              Firebase hosting and CI/CD pipelines.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m probably exploring new tools or
              figuring out how to make something just a little bit faster.
            </p>
          </motion.div>

          {/* Info Cards */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {infoCards.map((card, i) => (
              <Card key={card.label} className="flex flex-col items-center text-center p-5">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                >
                  <div className="mb-3 rounded-xl bg-accent-primary/10 p-3">
                    <card.icon size={22} className="text-accent-primary" />
                  </div>
                </motion.div>
                <span className="text-xs text-foreground-muted">{card.label}</span>
                <span className="mt-1 text-sm font-semibold text-foreground">
                  {card.value}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
