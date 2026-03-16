import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist or has been moved.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <Container className="text-center">
        <h1 className="text-7xl font-bold gradient-text sm:text-8xl">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground sm:text-2xl">
          Page Not Found
        </h2>
        <p className="mt-2 text-foreground-secondary">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Button href="/">
            <ArrowLeft size={16} />
            Back to Home
          </Button>
        </div>
      </Container>
    </main>
  );
}
