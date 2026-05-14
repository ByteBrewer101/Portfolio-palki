"use client";

import { motion } from "framer-motion";

interface TagProps {
  label: string;
  size?: "sm" | "md";
}

export default function Tag({ label, size = "sm" }: TagProps) {
  return (
    <motion.span
      whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 10 } }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: size === "sm" ? "4px 8px" : "6px 12px",
        fontSize: size === "sm" ? "10px" : "11px",
        fontWeight: 600,
        background: "transparent",
        color: "var(--color-text-primary)",
        border: "1px solid var(--color-border)",
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        cursor: "crosshair",
        userSelect: "none",
      }}
    >
      {label}
    </motion.span>
  );
}
