"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";

interface Project {
  id: string;
  title: string;
  shortDesc: string;
  tags: string[];
  category: string;
  year: string;
  status: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const router = useRouter();

  return (
    <motion.div
      onClick={() => router.push(`/projects/${project.id}`)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ type: "spring", stiffness: 100 + index * 20, damping: 20, mass: 2.5, delay: index * 0.1 }}
      whileHover={{ y: 0, scale: 0.99, transition: { type: "spring", stiffness: 400, damping: 20, mass: 4 } }}
      whileTap={{ scale: 0.98, transition: { type: "spring", stiffness: 500, damping: 15, mass: 2 } }}
      style={{
        background: "transparent",
        border: "1px solid var(--color-border)",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        position: "relative",
        cursor: "crosshair", // Technical feel
      }}
    >
      {/* Blueprint construction marks */}
      <div style={{ position: "absolute", top: -5, left: -5, width: 10, height: 10, borderTop: "1px solid var(--color-border)", borderLeft: "1px solid var(--color-border)" }} />
      <div style={{ position: "absolute", top: -5, right: -5, width: 10, height: 10, borderTop: "1px solid var(--color-border)", borderRight: "1px solid var(--color-border)" }} />
      <div style={{ position: "absolute", bottom: -5, left: -5, width: 10, height: 10, borderBottom: "1px solid var(--color-border)", borderLeft: "1px solid var(--color-border)" }} />
      <div style={{ position: "absolute", bottom: -5, right: -5, width: 10, height: 10, borderBottom: "1px solid var(--color-border)", borderRight: "1px solid var(--color-border)" }} />

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid var(--color-border)", paddingBottom: "16px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <h3 style={{
            fontSize: "20px",
            fontWeight: 700,
            color: "var(--color-text-primary)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}>
            {project.title}
          </h3>
          <span style={{
            fontSize: "11px",
            fontWeight: 400,
            color: "var(--color-text-primary)",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
          }}>
            ELEV. / {project.category}
          </span>
        </div>

        {/* Raw Metadata instead of status badges */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
          <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em" }}>YEAR: {project.year}</span>
          <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em" }}>STAT: {project.status.toUpperCase()}</span>
        </div>
      </div>

      {/* Description */}
      <p style={{
        fontSize: "13px",
        color: "var(--color-text-primary)",
        lineHeight: 1.6,
        flexGrow: 1,
        borderLeft: "1px solid var(--color-border)",
        paddingLeft: "16px",
      }}>
        {project.shortDesc}
      </p>

      {/* Tags as tabular elements */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
        {project.tags.slice(0, 4).map((tag, i) => (
          <span key={tag} style={{
            padding: "6px 12px",
            fontSize: "10px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            borderRight: i !== Math.min(3, project.tags.length - 1) ? "1px solid var(--color-border)" : "none",
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Footer actions */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: "8px",
      }}>
        <div style={{ display: "flex", gap: "16px" }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: "4px", color: "var(--color-text-primary)" }}
          >
            [ SRC ]
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: "4px", color: "var(--color-text-primary)" }}
          >
            <ExternalLink size={12} /> EXT
          </a>
        </div>
      </div>
    </motion.div>
  );
}
