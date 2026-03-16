import type { Metadata } from "next";
import { Mail, MapPin, Clock, Github, Linkedin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageTransition } from "@/components/shared/PageTransition";
import { ContactForm } from "@/components/shared/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Want to work together? Reach out to Kishan Khadela — Senior Frontend Engineer based in Ahmedabad, India. Available for remote roles, freelance projects, and collaborations across US, UK, and European timezones.",
  openGraph: {
    title: "Get in Touch — Kishan Khadela",
    description:
      "Available for remote roles and freelance projects. Let's build something great together.",
  },
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.links.email,
    href: `mailto:${siteConfig.links.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Ahmedabad, India (Remote)",
    href: null,
  },
  {
    icon: Clock,
    label: "Timezone Flexibility",
    value: "IST — overlap with US, UK & EU",
    href: null,
  },
];

const socialLinks = [
  { icon: Github, href: siteConfig.links.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.links.linkedin, label: "LinkedIn" },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <main className="pt-24">
        <section className="py-[var(--section-padding)] relative">
          <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
          <Container className="relative">
            <SectionHeading
              title="Get in Touch"
              subtitle="Available for remote roles and freelance projects. Let's discuss how I can help bring your product vision to life."
            />

            <div className="grid gap-12 lg:grid-cols-5">
              {/* Contact Form */}
              <div className="lg:col-span-3">
                <div className="glass-card rounded-2xl p-6 sm:p-8">
                  <h2 className="mb-6 text-xl font-semibold text-foreground">
                    Send a Message
                  </h2>
                  <ContactForm />
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-2 space-y-6">
                {/* Contact Info */}
                <div className="glass-card rounded-2xl p-6">
                  <h2 className="mb-4 text-lg font-semibold text-foreground">
                    Contact Info
                  </h2>
                  <div className="space-y-4">
                    {contactInfo.map((info) => (
                      <div key={info.label} className="flex items-start gap-3">
                        <div className="rounded-lg bg-accent-primary/10 p-2">
                          <info.icon
                            size={16}
                            className="text-accent-primary"
                          />
                        </div>
                        <div>
                          <p className="text-xs text-foreground-muted">
                            {info.label}
                          </p>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-sm font-medium text-foreground hover:text-accent-secondary transition-colors"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-foreground">
                              {info.value}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="glass-card rounded-2xl p-6">
                  <h2 className="mb-4 text-lg font-semibold text-foreground">
                    Find Me Online
                  </h2>
                  <div className="flex gap-3">
                    {socialLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-foreground-muted transition-all hover:border-accent-primary hover:text-accent-primary hover:shadow-[0_0_15px_rgba(124,58,237,0.15)]"
                        aria-label={link.label}
                      >
                        <link.icon size={18} />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-sm font-medium text-emerald-400">
                      Currently Available
                    </span>
                  </div>
                  <p className="text-sm text-foreground-secondary">
                    Open to full-time remote positions and freelance projects.
                    Preferred engagement: long-term partnerships with SaaS
                    companies.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </PageTransition>
  );
}
