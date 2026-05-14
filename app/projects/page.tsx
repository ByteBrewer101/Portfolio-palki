"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { FadeIn } from "@/components/AnimationPrimitives";
import Footer from "@/components/Footer";
import data from "@/data/projects.json";

const { projects } = data;

const allCategories = [
  "ALL",
  ...Array.from(new Set(projects.map((p) => p.category.split(" / ")[0].toUpperCase()))),
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filtered =
    activeFilter === "ALL"
      ? projects
      : projects.filter((p) => p.category.toUpperCase().includes(activeFilter));

  return (
    <>
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "160px 24px 80px",
      }}>
        {/* Header */}
        <FadeIn>
          <div style={{ borderLeft: "1px solid var(--color-border)", paddingLeft: "24px", position: "relative", marginBottom: "40px" }}>
            <div style={{ position: "absolute", top: 0, left: -4, width: 7, height: 1, background: "var(--color-border)" }} />
            <p style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-text-primary)",
              marginBottom: "16px",
            }}>
              [ SPEC.INDEX // BLUEPRINTS ]
            </p>
            <h1 style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "var(--color-text-primary)",
              textTransform: "uppercase",
              maxWidth: "600px",
            }}>
              All Projects
            </h1>
            <p style={{
              fontSize: "13px",
              color: "var(--color-text-primary)",
              lineHeight: 1.6,
              maxWidth: "480px",
              marginTop: "24px",
            }}>
              Index of structural models, digital architecture, and deployed mechanisms.
            </p>
          </div>
        </FadeIn>

        {/* Filter pills */}
        <FadeIn delay={0.1}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0", marginBottom: "24px", border: "1px solid var(--color-border)" }}>
            {allCategories.map((cat, i) => (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                whileHover={{ 
                  backgroundColor: "var(--color-text-primary)", 
                  color: "var(--color-bg)",
                  transition: { type: "spring", stiffness: 400, damping: 25 } 
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: "12px 24px",
                  border: "none",
                  borderRight: i !== allCategories.length - 1 ? "1px solid var(--color-border)" : "none",
                  backgroundColor: activeFilter === cat ? "var(--color-text-primary)" : "transparent",
                  color: activeFilter === cat ? "var(--color-bg)" : "var(--color-text-primary)",
                  fontSize: "11px",
                  fontWeight: 600,
                  cursor: "crosshair",
                  letterSpacing: "0.15em",
                  transition: "background-color 0.2s, color 0.2s"
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </FadeIn>

        {/* Project count */}
        <FadeIn delay={0.15}>
          <p style={{
            fontSize: "10px",
            color: "var(--color-text-primary)",
            marginBottom: "40px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}>
            [ FOUND: {filtered.length} ITEM{filtered.length !== 1 ? "S" : ""} ]
          </p>
        </FadeIn>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
              gap: "24px",
            }}
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <Footer />
    </>
  );
}
