import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Palki Sharma — Structural / Fullstack",
  description: "Architectural blueprint portfolio of Palki Sharma.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={jbMono.variable}>
        <ThemeProvider>
          <Navbar />
          <main style={{ position: "relative", zIndex: 1 }}>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
