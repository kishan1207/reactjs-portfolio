"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// ──────────────────────────────────────────────
// Get your free access key from https://web3forms.com
// Enter your email → receive key → paste below
// ──────────────────────────────────────────────
const WEB3FORMS_ACCESS_KEY = "fedb2c46-b755-4712-ad93-6a73ef2265d5";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: "Kishan's Portfolio",
          subject: `Portfolio Contact: ${data.subject}`,
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }

      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const inputClasses =
    "w-full rounded-xl bg-surface border border-border px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary transition-colors";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground-secondary">
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your name"
            className={cn(inputClasses, errors.name && "border-red-500")}
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground-secondary">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            className={cn(inputClasses, errors.email && "border-red-500")}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-foreground-secondary">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          placeholder="Project inquiry, job opportunity, etc."
          className={cn(inputClasses, errors.subject && "border-red-500")}
          {...register("subject", { required: "Subject is required" })}
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground-secondary">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me about your project or opportunity..."
          className={cn(inputClasses, "resize-none", errors.message && "border-red-500")}
          {...register("message", {
            required: "Message is required",
            minLength: { value: 20, message: "Message must be at least 20 characters" },
          })}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <div className="flex items-center gap-4">
        <Button type="submit" className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Sending...
            </>
          ) : (
            <>
              <Send size={16} />
              Send Message
            </>
          )}
        </Button>

        {status === "success" && (
          <span className="flex items-center gap-1.5 text-sm text-emerald-400">
            <CheckCircle size={16} />
            Message sent successfully!
          </span>
        )}
        {status === "error" && (
          <span className="flex items-center gap-1.5 text-sm text-red-400">
            <AlertCircle size={16} />
            Failed to send. Please try again.
          </span>
        )}
      </div>
    </form>
  );
}
