"use client";

import { motion } from "framer-motion";

interface StatCardProps {
  value: string;
  label: string;
  delay?: number;
}

export default function StatCard({ value, label, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 20, mass: 1.5, delay }}
      whileHover={{ scale: 0.98, transition: { type: "spring", stiffness: 400, damping: 25 } }}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "24px",
        background: "transparent",
        border: "1px solid var(--color-border)",
        position: "relative",
        cursor: "crosshair",
        flex: "1 1 200px",
      }}
    >
      {/* Tick marks */}
      <div style={{ position: "absolute", top: 0, left: "50%", width: 1, height: 6, background: "var(--color-border)" }} />
      <div style={{ position: "absolute", bottom: 0, left: "50%", width: 1, height: 6, background: "var(--color-border)" }} />
      <div style={{ position: "absolute", left: 0, top: "50%", width: 6, height: 1, background: "var(--color-border)" }} />
      <div style={{ position: "absolute", right: 0, top: "50%", width: 6, height: 1, background: "var(--color-border)" }} />

      <span style={{
        fontSize: "36px",
        fontWeight: 400,
        color: "var(--color-text-primary)",
        letterSpacing: "-0.05em",
        lineHeight: 1,
        fontFamily: "var(--font-mono)",
      }}>
        {value}
      </span>
      <span style={{
        fontSize: "10px",
        fontWeight: 400,
        color: "var(--color-text-primary)",
        textTransform: "uppercase",
        letterSpacing: "0.15em",
        borderTop: "1px solid var(--color-border)",
        paddingTop: "12px",
      }}>
        {label}
      </span>
    </motion.div>
  );
}
