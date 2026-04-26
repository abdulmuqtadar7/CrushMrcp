"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Moon, Sun, Sparkles, BarChart3, Plus } from "lucide-react";
import { useAppStore } from "@/lib/store";

export function Header() {
  const theme = useAppStore((s) => s.settings.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);

  return (
    <header className="sticky top-0 z-40 glass border-b" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 18 }}
            className="h-9 w-9 rounded-xl flex items-center justify-center text-white shadow-md"
            style={{
              background: "linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)",
            }}
          >
            <Sparkles className="h-5 w-5" />
          </motion.div>
          <div className="leading-tight">
            <div className="font-semibold tracking-tight">CrushMrcp</div>
            <div className="text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-soft)" }}>
              MRCP 1 · Practice Bank
            </div>
          </div>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/new"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg-soft)]"
          >
            <Plus className="h-4 w-4" />
            New block
          </Link>
          <Link
            href="/performance"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg-soft)]"
          >
            <BarChart3 className="h-4 w-4" />
            Performance
          </Link>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg hover:bg-[var(--bg-soft)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
