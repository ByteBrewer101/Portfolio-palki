"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft, ExternalLink,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import Tag from "@/components/Tag";
import { FadeIn, SlideIn, StaggerContainer, StaggerItem } from "@/components/AnimationPrimitives";
import Footer from "@/components/Footer";

interface Project {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  tags: string[];
  category: string;
  year: string;
  status: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  highlights: string[];
  metrics: Record<string, any>;
}

interface Props {
  project: Project;
  prevProject: Project | null;
  nextProject: Project | null;
}

export default function ProjectDetailClient({ project, prevProject, nextProject }: Props) {
  return (
    <>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "160px 24px 80px" }}>

        {/* Back */}
        <FadeIn delay={0}>
          <Link href="/projects" style={{ textDecoration: "none", display: "inline-block", marginBottom: "64px" }}>
            <motion.div
              whileHover={{ x: -5, transition: { type: "spring", stiffness: 400, damping: 10 } }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "11px",
                color: "var(--color-text-primary)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                cursor: "crosshair",
              }}
            >
              <ArrowLeft size={14} /> [ INDEX ]
            </motion.div>
          </Link>
        </FadeIn>

        {/* Hero area */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "64px",
          alignItems: "flex-start",
          marginBottom: "80px",
        }}
          className="detail-header-grid"
        >
          <div style={{ borderLeft: "1px solid var(--color-border)", paddingLeft: "32px", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, left: -4, width: 7, height: 1, background: "var(--color-border)" }} />
            {/* Category & year */}
            <FadeIn delay={0.05}>
              <div style={{
                display: "flex",
                gap: "16px",
                alignItems: "center",
                marginBottom: "24px",
                flexWrap: "wrap",
              }}>
                <span style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--color-text-primary)",
                }}>
                  [ SPEC // {project.category.toUpperCase()} ]
                </span>
                <span style={{
                  fontSize: "10px",
                  fontWeight: 400,
                  color: "var(--color-text-primary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                }}>
                  YEAR: {project.year}
                </span>
              </div>
            </FadeIn>

            {/* Title */}
            <FadeIn delay={0.1}>
              <h1 style={{
                fontSize: "clamp(40px, 6vw, 80px)",
                fontWeight: 400,
                letterSpacing: "-0.02em",
                lineHeight: 1,
                color: "var(--color-text-primary)",
                marginBottom: "24px",
                textTransform: "uppercase",
              }}>
                {project.title}
              </h1>
            </FadeIn>

            {/* Short desc */}
            <FadeIn delay={0.15}>
              <p style={{
                fontSize: "15px",
                color: "var(--color-text-primary)",
                lineHeight: 1.6,
                maxWidth: "600px",
                marginBottom: "32px",
              }}>
                {project.shortDesc}
              </p>
            </FadeIn>

            {/* Tags */}
            <FadeIn delay={0.2}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0", marginBottom: "40px", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
                {project.tags.map((tag, i) => (
                  <span key={tag} style={{
                    padding: "8px 16px",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    borderRight: i !== project.tags.length - 1 ? "1px solid var(--color-border)" : "none",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>

            {/* Action buttons */}
            <FadeIn delay={0.25}>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                  <motion.div
                    whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 10 } }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 24px",
                      background: "var(--color-text-primary)",
                      color: "var(--color-bg)",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "crosshair",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    <ExternalLink size={14} /> DEPLOYMENT
                  </motion.div>
                </a>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                  <motion.div
                    whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 10 } }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 24px",
                      border: "1px solid var(--color-border)",
                      background: "transparent",
                      color: "var(--color-text-primary)",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "crosshair",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    <GitHubIcon size={14} /> REPOSITORY
                  </motion.div>
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Status card */}
          <SlideIn direction="right" delay={0.15}>
            <div style={{
              padding: "32px",
              border: "1px solid var(--color-border)",
              background: "transparent",
              minWidth: "240px",
              flexShrink: 0,
              position: "relative",
            }}>
              <div style={{ position: "absolute", top: -5, left: -5, width: 10, height: 10, borderTop: "1px solid var(--color-border)", borderLeft: "1px solid var(--color-border)" }} />
              <div style={{ position: "absolute", top: -5, right: -5, width: 10, height: 10, borderTop: "1px solid var(--color-border)", borderRight: "1px solid var(--color-border)" }} />
              <div style={{ position: "absolute", bottom: -5, left: -5, width: 10, height: 10, borderBottom: "1px solid var(--color-border)", borderLeft: "1px solid var(--color-border)" }} />
              <div style={{ position: "absolute", bottom: -5, right: -5, width: 10, height: 10, borderBottom: "1px solid var(--color-border)", borderRight: "1px solid var(--color-border)" }} />

              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "32px",
                paddingBottom: "16px",
                borderBottom: "1px solid var(--color-border)",
              }}>
                <span style={{ fontSize: "10px", fontWeight: 600, color: "var(--color-text-primary)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  STAT: {project.status}
                </span>
              </div>
              {Object.entries(project.metrics).map(([key, val]) => (
                <div key={key} style={{ marginBottom: "24px" }}>
                  <div style={{
                    fontSize: "24px",
                    fontWeight: 400,
                    color: "var(--color-text-primary)",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                    fontFamily: "var(--font-mono)",
                  }}>
                    {val}
                  </div>
                  <div style={{
                    fontSize: "10px",
                    fontWeight: 400,
                    color: "var(--color-text-primary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    marginTop: "8px",
                  }}>
                    {key.replace(/([A-Z])/g, " $1")}
                  </div>
                </div>
              ))}
            </div>
          </SlideIn>
        </div>

        {/* SECTION DIVIDER */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "80px", position: "relative" }}>
          <div style={{ width: "100%", height: "1px", background: "var(--color-border)" }}>
            {[0, 25, 50, 75, 100].map(pct => (
              <div key={pct} style={{ position: "absolute", left: `${pct}%`, top: "-4px", width: "1px", height: "9px", background: "var(--color-border)" }} />
            ))}
          </div>
        </div>

        {/* Main body */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "start",
        }}
          className="detail-body-grid"
        >
          {/* Long description */}
          <div>
            <FadeIn>
              <h2 style={{
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                color: "var(--color-text-primary)",
                marginBottom: "24px",
                textTransform: "uppercase",
              }}>
                [ DETAILED SPECIFICATION ]
              </h2>
              <p style={{
                fontSize: "14px",
                color: "var(--color-text-primary)",
                lineHeight: 1.8,
              }}>
                {project.longDesc}
              </p>
            </FadeIn>
          </div>

          {/* Highlights */}
          <FadeIn delay={0.1}>
            <div style={{
              borderLeft: "1px solid var(--color-border)",
              paddingLeft: "32px",
              position: "relative",
            }}>
              <div style={{ position: "absolute", top: 0, left: -4, width: 7, height: 1, background: "var(--color-border)" }} />
              <h3 style={{
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--color-text-primary)",
                marginBottom: "24px",
              }}>
                [ ARCHITECTURAL FEATURES ]
              </h3>
              <StaggerContainer>
                <div style={{ display: "flex", flexDirection: "column", gap: "0", borderTop: "1px solid var(--color-border)" }}>
                  {project.highlights.map((h, i) => (
                    <StaggerItem key={i}>
                      <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "16px 0", borderBottom: "1px solid var(--color-border)" }}>
                        <span style={{ fontSize: "10px", color: "var(--color-text-primary)", letterSpacing: "0.1em" }}>
                          {(i + 1).toString().padStart(2, "0")}
                        </span>
                        <span style={{ fontSize: "13px", color: "var(--color-text-primary)", lineHeight: 1.6 }}>
                          {h}
                        </span>
                      </div>
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>
            </div>
          </FadeIn>
        </div>

        {/* ─── Prev / Next navigation ─── */}
        <div style={{
          borderTop: "1px solid var(--color-border)",
          marginTop: "120px",
          paddingTop: "40px",
          display: "flex",
          justifyContent: "space-between",
          gap: "32px",
          flexWrap: "wrap",
        }}>
          {prevProject ? (
            <Link href={`/projects/${prevProject.id}`} style={{ textDecoration: "none", flex: 1 }}>
              <motion.div
                whileHover={{ x: -10, transition: { type: "spring", stiffness: 300, damping: 15 } }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  padding: "24px",
                  border: "1px solid var(--color-border)",
                }}
              >
                <span style={{ fontSize: "10px", color: "var(--color-text-primary)", letterSpacing: "0.15em", textTransform: "uppercase", display: "flex", gap: "8px", alignItems: "center" }}>
                  <ChevronLeft size={12} /> PREV_ELEVATION
                </span>
                <span style={{ fontSize: "16px", fontWeight: 400, color: "var(--color-text-primary)", textTransform: "uppercase" }}>
                  {prevProject.title}
                </span>
              </motion.div>
            </Link>
          ) : <div style={{ flex: 1 }} />}

          {nextProject ? (
            <Link href={`/projects/${nextProject.id}`} style={{ textDecoration: "none", flex: 1, textAlign: "right" }}>
              <motion.div
                whileHover={{ x: 10, transition: { type: "spring", stiffness: 300, damping: 15 } }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  alignItems: "flex-end",
                  padding: "24px",
                  border: "1px solid var(--color-border)",
                }}
              >
                <span style={{ fontSize: "10px", color: "var(--color-text-primary)", letterSpacing: "0.15em", textTransform: "uppercase", display: "flex", gap: "8px", alignItems: "center" }}>
                  NEXT_ELEVATION <ChevronRight size={12} />
                </span>
                <span style={{ fontSize: "16px", fontWeight: 400, color: "var(--color-text-primary)", textTransform: "uppercase" }}>
                  {nextProject.title}
                </span>
              </motion.div>
            </Link>
          ) : <div style={{ flex: 1 }} />}
        </div>
      </div>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .detail-header-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .detail-body-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </>
  );
}
