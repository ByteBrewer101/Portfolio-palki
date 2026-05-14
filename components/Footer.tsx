"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, TwitterXIcon } from "@/components/SocialIcons";
import data from "@/data/projects.json";

const { developer } = data;

const socials = [
  { Icon: GitHubIcon, href: developer.github, label: "GitHub" },
  { Icon: LinkedInIcon, href: developer.linkedin, label: "LinkedIn" },
  { Icon: TwitterXIcon, href: developer.twitter, label: "Twitter" },
  { Icon: Mail, href: `mailto:${developer.email}`, label: "Email" },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer style={{
      borderTop: "1px solid var(--color-border)",
      marginTop: "120px",
      padding: "40px 24px",
      position: "relative",
      zIndex: 1,
    }}>
      {/* Structural marks */}
      <div style={{ position: "absolute", top: 0, left: "24px", width: "1px", height: "10px", background: "var(--color-border)" }} />
      <div style={{ position: "absolute", top: 0, right: "24px", width: "1px", height: "10px", background: "var(--color-border)" }} />
      <div style={{ position: "absolute", top: 0, left: "50%", width: "1px", height: "10px", background: "var(--color-border)" }} />

      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "40px",
        paddingTop: "24px"
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span style={{
            fontWeight: 600,
            fontSize: "12px",
            color: "var(--color-text-primary)",
            letterSpacing: "0.2em",
            textTransform: "uppercase"
          }}>
            [ AUTH. : {developer.name} ]
          </span>
          <span style={{ fontSize: "10px", color: "var(--color-text-primary)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            REV. {new Date().getFullYear()} // STRICTLY STRUCTURAL
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
          {socials.map(({ Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 10 } }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: 48,
                height: 48,
                border: "1px solid var(--color-border)",
                borderRight: "none",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text-primary)",
                textDecoration: "none",
                cursor: "crosshair",
              }}
            >
              <Icon size={16} />
            </motion.a>
          ))}

          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 10 } }}
            whileTap={{ scale: 0.95 }}
            style={{
              width: 48,
              height: 48,
              border: "1px solid var(--color-border)",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-text-primary)",
              cursor: "crosshair",
            }}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
