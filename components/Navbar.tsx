"use client";

import { useTheme } from "./ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/projects", label: "PROJ" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, mass: 1 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: scrolled ? "0" : "24px 0",
          transition: "padding 0.3s ease",
          backgroundColor: scrolled ? "var(--color-bg)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--color-border)" : "none",
        }}
      >
        {scrolled && (
          <>
            <div style={{ position: "absolute", bottom: -5, left: 24, width: 1, height: 10, background: "var(--color-border)" }} />
            <div style={{ position: "absolute", bottom: -5, right: 24, width: 1, height: 10, background: "var(--color-border)" }} />
          </>
        )}
        
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: scrolled ? "16px 24px" : "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "padding 0.3s ease",
        }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none" }}>
            <motion.div
              whileHover={{ x: 5, transition: { type: "spring", stiffness: 400, damping: 10 } }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                cursor: "crosshair",
              }}
            >
              <div style={{
                width: 32,
                height: 32,
                border: "1px solid var(--color-border)",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text-primary)",
                fontWeight: 600,
                fontSize: "12px",
                position: "relative",
              }}>
                <div style={{ position: "absolute", top: -2, left: -2, width: 4, height: 4, borderTop: "1px solid var(--color-border)", borderLeft: "1px solid var(--color-border)" }} />
                <div style={{ position: "absolute", bottom: -2, right: -2, width: 4, height: 4, borderBottom: "1px solid var(--color-border)", borderRight: "1px solid var(--color-border)" }} />
                PS
              </div>
              <span style={{
                fontWeight: 600,
                fontSize: "12px",
                color: "var(--color-text-primary)",
                letterSpacing: "0.2em",
                textTransform: "uppercase"
              }}>
                [ Palak Singh ]
              </span>
            </motion.div>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "0" }}
            className="hidden-mobile">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link key={link.href} href={link.href} style={{ textDecoration: "none" }}>
                  <motion.div
                    whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 10 } }}
                    style={{
                      padding: "8px 24px",
                      border: "1px solid var(--color-border)",
                      borderRight: i !== navLinks.length - 1 ? "none" : "1px solid var(--color-border)",
                      fontSize: "11px",
                      fontWeight: 600,
                      color: isActive ? "var(--color-bg)" : "var(--color-text-primary)",
                      backgroundColor: isActive ? "var(--color-text-primary)" : "transparent",
                      cursor: "crosshair",
                      letterSpacing: "0.15em",
                    }}
                  >
                    {link.label}
                  </motion.div>
                </Link>
              );
            })}

            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 10 } }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginLeft: "24px",
                width: 34,
                height: 34,
                border: "1px solid var(--color-border)",
                background: "transparent",
                cursor: "crosshair",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text-primary)",
              }}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  style={{ display: "flex" }}
                >
                  {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* CTA */}
            <Link href="mailto:palaksingh2802@gmail.com" style={{ textDecoration: "none", marginLeft: "8px" }}>
              <motion.div
                whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 10 } }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "8px 16px",
                  border: "1px solid var(--color-border)",
                  background: "var(--color-text-primary)",
                  color: "var(--color-bg)",
                  fontSize: "11px",
                  fontWeight: 600,
                  cursor: "crosshair",
                  letterSpacing: "0.15em",
                }}
              >
                HIRE_REQ
              </motion.div>
            </Link>
          </nav>

          {/* Mobile controls */}
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}
            className="mobile-only">
            <motion.button
              onClick={toggleTheme}
              whileTap={{ scale: 0.92 }}
              style={{
                width: 36,
                height: 36,
                border: "1px solid var(--color-border)",
                background: "transparent",
                cursor: "crosshair",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text-primary)",
              }}
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </motion.button>
            <motion.button
              onClick={() => setMobileOpen((o) => !o)}
              whileTap={{ scale: 0.92 }}
              style={{
                width: 36,
                height: 36,
                border: "1px solid var(--color-border)",
                background: "transparent",
                cursor: "crosshair",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text-primary)",
              }}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            style={{
              position: "fixed",
              top: "72px",
              left: "16px",
              right: "16px",
              zIndex: 49,
              background: "var(--color-bg)",
              border: "1px solid var(--color-border)",
              padding: "16px",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.05 }}
              >
                <Link href={link.href} style={{ textDecoration: "none" }}>
                  <div style={{
                    padding: "16px",
                    borderBottom: "1px solid var(--color-border)",
                    fontSize: "12px",
                    color: "var(--color-text-primary)",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                  }}>
                    {link.label}
                  </div>
                </Link>
              </motion.div>
            ))}
            <Link href="mailto:palaksingh2802@gmail.com" style={{ textDecoration: "none" }}>
              <div style={{
                padding: "16px",
                fontSize: "12px",
                color: "var(--color-text-primary)",
                fontWeight: 600,
                letterSpacing: "0.2em",
                display: "flex",
                justifyContent: "space-between",
              }}>
                <span>HIRE_REQ</span> <span>→</span>
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) { .mobile-only { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } }
      `}</style>
    </>
  );
}
