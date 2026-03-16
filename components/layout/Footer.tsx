import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { href: siteConfig.links.github, icon: Github, label: "GitHub" },
  { href: siteConfig.links.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: `mailto:${siteConfig.links.email}`, icon: Mail, label: "Email" },
];

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center gap-3 md:items-start">
            <span className="text-xl font-bold gradient-text">Kishan.</span>
            <p className="text-sm text-foreground-muted">
              Senior Frontend Engineer
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for Remote Work
            </span>
          </div>

          {/* Links */}
          <nav className="flex gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-foreground-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border p-2.5 text-foreground-muted transition-all hover:border-border-hover hover:text-foreground hover:shadow-[0_0_12px_rgba(124,58,237,0.1)]"
                aria-label={link.label}
              >
                <link.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="section-divider mt-8" />
        <p className="mt-8 text-center text-xs text-foreground-muted">
          &copy; {new Date().getFullYear()} Kishan Khadela. Built with Next.js &
          Tailwind CSS.
        </p>
      </Container>
    </footer>
  );
}
