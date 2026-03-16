"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function ContactCTA() {
  return (
    <section id="contact" className="py-[var(--section-padding)] relative">
      <div className="section-divider" />
      <Container className="pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-glass-border bg-gradient-to-br from-surface to-background-secondary p-10 text-center sm:p-16"
        >
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-accent-primary/15 blur-[80px]" />
            <div className="absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-accent-secondary/10 blur-[60px]" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something{" "}
              <span className="gradient-text">Great Together</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-foreground-secondary">
              Available for remote roles and freelance projects across US, UK,
              and European timezones. Let&apos;s discuss how I can help bring your
              product vision to life.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href={`mailto:${siteConfig.links.email}`}
                size="lg"
                external
              >
                <Mail size={18} />
                Get in Touch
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
            </div>

            {/* Direct email */}
            <p className="mt-6 text-sm text-foreground-muted">
              or email me directly at{" "}
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="text-accent-secondary hover:underline"
              >
                {siteConfig.links.email}
              </a>
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
