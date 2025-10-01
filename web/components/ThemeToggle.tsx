"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Initialize from saved value or system preference
  useEffect(() => {
    const saved = localStorage.getItem("nf-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved ? saved === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", initial);
    setIsDark(initial);
    setMounted(true);
  }, []);

  // Keep in sync with OS changes *unless* user picked manually
  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      const saved = localStorage.getItem("nf-theme");
      if (!saved) {
        document.documentElement.classList.toggle("dark", e.matches);
        setIsDark(e.matches);
      }
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  if (!mounted) return null;

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("nf-theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={isDark}
      className="rounded-xl border px-3 py-1.5 text-sm transition hover:opacity-90"
      style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--fg)" }}
      aria-label="Toggle theme"
      title={isDark ? "Switch to light" : "Switch to dark"}
    >
      {isDark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}