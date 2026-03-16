import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "glow";
  className?: string;
}

const variants = {
  default:
    "bg-surface border border-border text-foreground-secondary",
  accent:
    "bg-accent-primary/10 border border-accent-primary/20 text-accent-primary",
  glow: "bg-accent-primary/10 border border-accent-primary/30 text-accent-secondary shadow-[0_0_12px_rgba(124,58,237,0.15)]",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
