"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { AIHeroBackground } from "@/components/shared/AIHeroBackground";

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "20+", label: "Projects Delivered" },
  { value: "10+", label: "Happy Clients" },
  { value: "95+", label: "Lighthouse Score" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D AI Animated Background */}
      <AIHeroBackground />

      <Container className="relative z-10 pt-24 pb-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Availability Badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <Badge variant="glow" className="mb-6">
              <Sparkles size={12} />
              Available for Remote Work — US, UK & Europe
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            I Build{" "}
            <span className="gradient-text">Scalable SaaS</span>
            <br />
            Products That{" "}
            <span className="gradient-text-accent">Drive Growth</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-2xl text-lg text-foreground-secondary sm:text-xl"
          >
            I&apos;m Kishan Khadela, a Senior Frontend Engineer who turns complex
            ideas into clean, fast web applications. Over the past 4+ years,
            I&apos;ve helped startups and enterprises ship production-ready React.js
            and Next.js products — from SaaS dashboards to multi-tenant
            platforms used by thousands.
          </motion.p>

          {/* Location */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-4 flex items-center gap-2 text-sm text-foreground-muted"
          >
            <MapPin size={14} />
            <span>Based in Ahmedabad, India — Working globally across timezones</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button href="#projects" size="lg">
              View My Work
              <ArrowRight size={18} />
            </Button>
            <Button
              href="/resume/kishan-resume.pdf"
              variant="secondary"
              size="lg"
              download
            >
              <Download size={18} />
              Download Resume
            </Button>
          </motion.div>

          {/* Trust Stats */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-16 grid w-full max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center lg:text-left"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-foreground-muted">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="h-10 w-6 rounded-full border-2 border-foreground-muted/30 flex items-start justify-center p-1.5">
          <motion.div
            className="h-2 w-1 rounded-full bg-accent-primary"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
