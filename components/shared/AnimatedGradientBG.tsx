"use client";

import { motion } from "framer-motion";

export function AnimatedGradientBG() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Animated orb 1 — purple */}
      <motion.div
        className="absolute h-[500px] w-[500px] rounded-full bg-accent-primary/20 blur-[128px]"
        animate={{
          x: ["-10%", "5%", "-10%"],
          y: ["-20%", "10%", "-20%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ top: "-10%", left: "15%" }}
      />

      {/* Animated orb 2 — cyan */}
      <motion.div
        className="absolute h-[400px] w-[400px] rounded-full bg-accent-secondary/15 blur-[100px]"
        animate={{
          x: ["5%", "-10%", "5%"],
          y: ["10%", "-5%", "10%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ top: "30%", right: "10%" }}
      />

      {/* Animated orb 3 — violet */}
      <motion.div
        className="absolute h-[300px] w-[300px] rounded-full bg-accent-tertiary/10 blur-[80px]"
        animate={{
          x: ["-5%", "8%", "-5%"],
          y: ["5%", "-10%", "5%"],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ bottom: "10%", left: "40%" }}
      />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
