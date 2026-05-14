"use client";

import { motion } from "framer-motion";

interface SkillBadgeProps {
  skill: string;
  index: number;
}

export default function SkillBadge({ skill, index }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 150 + index * 10,
        damping: 18,
        mass: 1.5,
        delay: index * 0.05,
      }}
      whileHover={{ scale: 1.05 }}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.6}
      dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
      style={{
        padding: "8px 12px",
        border: "1px solid var(--color-border)",
        background: "transparent",
        fontSize: "11px",
        fontWeight: 400,
        color: "var(--color-text-primary)",
        cursor: "grab",
        userSelect: "none",
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        position: "relative",
      }}
      whileDrag={{ cursor: "grabbing", scale: 1.1, zIndex: 10, borderStyle: "dashed" }}
    >
      <div style={{ position: "absolute", top: -3, left: -3, width: 6, height: 6, borderTop: "1px solid var(--color-border)", borderLeft: "1px solid var(--color-border)" }} />
      <div style={{ position: "absolute", bottom: -3, right: -3, width: 6, height: 6, borderBottom: "1px solid var(--color-border)", borderRight: "1px solid var(--color-border)" }} />
      {skill}
    </motion.div>
  );
}
