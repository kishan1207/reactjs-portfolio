"use client";

import { motion } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/* ──────────────────────────────────────────────
   DATA — nodes, connections, particles
   ────────────────────────────────────────────── */

const NODES = [
  // Cluster top-left
  { x: 8, y: 12, s: 3 },
  { x: 15, y: 22, s: 4 },
  { x: 22, y: 8, s: 3 },
  { x: 5, y: 35, s: 2.5 },
  // Cluster center
  { x: 42, y: 18, s: 4 },
  { x: 50, y: 30, s: 3.5 },
  { x: 55, y: 12, s: 3 },
  { x: 48, y: 42, s: 2.5 },
  { x: 38, y: 35, s: 3 },
  // Cluster right
  { x: 75, y: 15, s: 3.5 },
  { x: 82, y: 28, s: 4 },
  { x: 88, y: 10, s: 3 },
  { x: 92, y: 38, s: 2.5 },
  // Bottom scatter
  { x: 20, y: 55, s: 2.5 },
  { x: 60, y: 58, s: 3 },
  { x: 78, y: 52, s: 2.5 },
  { x: 35, y: 65, s: 2 },
  { x: 68, y: 70, s: 2 },
];

const CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [1, 4],
  [4, 5], [5, 6], [5, 8], [4, 8], [5, 7], [6, 9],
  [9, 10], [10, 11], [10, 12],
  [3, 13], [8, 14], [7, 14], [14, 15],
  [13, 16], [14, 17], [15, 12],
];

// Connections that will have a "data pulse" traveling dot
const PULSE_CONNECTIONS = [1, 4, 9, 14, 17];

const PARTICLES = [
  { x: 12, y: 20, dx: 4, dy: -8, dur: 18, del: 0, color: "primary" as const },
  { x: 65, y: 15, dx: -6, dy: 5, dur: 22, del: 2, color: "secondary" as const },
  { x: 30, y: 70, dx: 8, dy: -12, dur: 20, del: 4, color: "primary" as const },
  { x: 85, y: 45, dx: -5, dy: -7, dur: 16, del: 1, color: "tertiary" as const },
  { x: 50, y: 80, dx: 6, dy: -10, dur: 24, del: 3, color: "secondary" as const },
  { x: 10, y: 55, dx: 10, dy: 5, dur: 19, del: 5, color: "primary" as const },
  { x: 78, y: 65, dx: -8, dy: -6, dur: 21, del: 2, color: "tertiary" as const },
  { x: 42, y: 40, dx: 5, dy: 8, dur: 17, del: 6, color: "secondary" as const },
];

/* ──────────────────────────────────────────────
   COMPONENT
   ────────────────────────────────────────────── */

export function AIHeroBackground() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const nodes = isMobile ? NODES.slice(0, 10) : NODES;
  const connections = isMobile
    ? CONNECTIONS.filter(([a, b]) => a < 10 && b < 10)
    : CONNECTIONS;
  const particles = isMobile ? PARTICLES.slice(0, 4) : PARTICLES;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* ─── Layer 1: Perspective Grid Floor ─── */}
      {!isMobile && (
        <div className="absolute inset-0 hero-perspective">
          <div
            className={`hero-grid-floor ${prefersReducedMotion ? "" : "hero-grid-floor--animated"}`}
          />
        </div>
      )}

      {/* ─── Layer 2: Ambient Gradient Orbs ─── */}
      <motion.div
        className="absolute h-[420px] w-[420px] rounded-full blur-[140px] will-change-transform"
        style={{ top: "-8%", left: "12%", background: "rgba(124, 58, 237, 0.18)" }}
        animate={prefersReducedMotion ? {} : {
          x: ["-10%", "5%", "-10%"],
          y: ["-15%", "10%", "-15%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute h-[340px] w-[340px] rounded-full blur-[120px] will-change-transform"
        style={{ top: "25%", right: "8%", background: "rgba(6, 182, 212, 0.14)" }}
        animate={prefersReducedMotion ? {} : {
          x: ["5%", "-10%", "5%"],
          y: ["8%", "-5%", "8%"],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute h-[260px] w-[260px] rounded-full blur-[100px] will-change-transform"
        style={{ bottom: "12%", left: "38%", background: "rgba(168, 85, 247, 0.10)" }}
        animate={prefersReducedMotion ? {} : {
          x: ["-5%", "8%", "-5%"],
          y: ["5%", "-8%", "5%"],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      {/* ─── Layer 3: Neural Network Constellation ─── */}
      <motion.svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 80"
        preserveAspectRatio="xMidYMid slice"
        animate={prefersReducedMotion ? {} : { rotate: [0, 1.5, 0, -1.5, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {/* Connection lines */}
        {connections.map(([a, b], i) => (
          <line
            key={`line-${i}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="url(#line-gradient)"
            strokeWidth={0.12}
            opacity={0.25}
          />
        ))}

        {/* Data pulses traveling along selected connections */}
        {!prefersReducedMotion &&
          PULSE_CONNECTIONS.map((ci) => {
            if (ci >= connections.length) return null;
            const [a, b] = connections[ci];
            if (a >= nodes.length || b >= nodes.length) return null;
            return (
              <motion.circle
                key={`pulse-${ci}`}
                r={0.5}
                fill="url(#node-gradient)"
                opacity={0.7}
                animate={{
                  cx: [nodes[a].x, nodes[b].x, nodes[a].x],
                  cy: [nodes[a].y, nodes[b].y, nodes[a].y],
                }}
                transition={{
                  duration: 4 + ci * 0.8,
                  repeat: Infinity,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: ci * 1.2,
                }}
              />
            );
          })}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={node.x}
            cy={node.y}
            r={node.s * 0.35}
            fill="url(#node-gradient)"
            opacity={0.6}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    r: [node.s * 0.35, node.s * 0.5, node.s * 0.35],
                    opacity: [0.5, 0.8, 0.5],
                  }
            }
            transition={{
              duration: 3 + (i % 4) * 0.5,
              repeat: Infinity,
              ease: [0.25, 0.1, 0.25, 1],
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Outer glow rings on key nodes */}
        {[1, 5, 10, 14].map((ni) => {
          if (ni >= nodes.length) return null;
          return (
            <motion.circle
              key={`ring-${ni}`}
              cx={nodes[ni].x}
              cy={nodes[ni].y}
              r={nodes[ni].s * 0.8}
              fill="none"
              stroke="url(#node-gradient)"
              strokeWidth={0.08}
              opacity={0.3}
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      r: [nodes[ni].s * 0.8, nodes[ni].s * 1.6, nodes[ni].s * 0.8],
                      opacity: [0.3, 0, 0.3],
                    }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: [0.25, 0.1, 0.25, 1],
                delay: ni * 0.4,
              }}
            />
          );
        })}

        {/* SVG Gradients */}
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.6" />
          </linearGradient>
          <radialGradient id="node-gradient">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.6" />
          </radialGradient>
        </defs>
      </motion.svg>

      {/* ─── Layer 4: Floating Holographic Particles ─── */}
      {particles.map((p, i) => (
        <motion.div
          key={`particle-${i}`}
          className={`absolute rounded-full will-change-transform ${
            p.color === "primary"
              ? "bg-accent-primary"
              : p.color === "secondary"
                ? "bg-accent-secondary"
                : "bg-accent-tertiary"
          }`}
          style={{
            width: 3 + (i % 3),
            height: 3 + (i % 3),
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  x: [0, p.dx * 10, p.dx * -5, 0],
                  y: [0, p.dy * 8, p.dy * -4, 0],
                  opacity: [0.15, 0.45, 0.2, 0.15],
                }
          }
          transition={{
            duration: p.dur,
            repeat: Infinity,
            ease: "linear",
            delay: p.del,
          }}
        />
      ))}

      {/* ─── Layer 5: Horizontal Scan Lines ─── */}
      {!prefersReducedMotion && (
        <>
          <div className="scan-line scan-line--1" />
          <div className="scan-line scan-line--2" />
          <div className="scan-line scan-line--3" />
        </>
      )}

      {/* ─── Layer 6: Radial Glow Spotlight ─── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(124, 58, 237, 0.08) 0%, transparent 70%)",
        }}
      />

      {/* ─── Layer 7: Vignette + Bottom Fade ─── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(5, 5, 5, 0.6) 100%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent" />
    </div>
  );
}
