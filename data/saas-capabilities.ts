import type { SaasCapability } from "@/lib/types";

export const saasCapabilities: SaasCapability[] = [
  {
    title: "Analytics Dashboards",
    description:
      "Interactive data visualization with real-time charts, custom widgets, and drill-down analytics for business intelligence.",
    icon: "BarChart3",
  },
  {
    title: "Multi-Tenant Architecture",
    description:
      "Secure multi-tenant systems with data isolation, role-based access control, and organization-level customization.",
    icon: "Building2",
  },
  {
    title: "Billing & Subscriptions",
    description:
      "Stripe-integrated payment systems with subscription management, usage metering, and invoice generation.",
    icon: "CreditCard",
  },
  {
    title: "Real-Time Data",
    description:
      "WebSocket-powered live data feeds, collaborative editing, and instant notification systems for responsive UIs.",
    icon: "Activity",
  },
  {
    title: "User Management",
    description:
      "Complete auth flows with SSO, team management, permission systems, and user onboarding experiences.",
    icon: "Users",
  },
  {
    title: "Responsive Dashboards",
    description:
      "Mobile-first dashboard layouts that adapt seamlessly from phone to desktop, ensuring productivity anywhere.",
    icon: "Monitor",
  },
];
