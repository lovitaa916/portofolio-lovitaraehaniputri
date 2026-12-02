"use client";

import { useEffect, useState } from "react";
import { Lightbulb } from "lucide-react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    setIsDark(root.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !isDark;
    if (nextDark) {
      root.classList.add("dark");
      localStorage.setItem("lovita-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("lovita-theme", "light");
    }
    setIsDark(nextDark);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Nyalakan lampu (Mode Terang)" : "Matikan lampu (Mode Gelap)"}
      title={isDark ? "Klik untuk Mode Terang" : "Klik untuk Mode Gelap"}
      className="group relative inline-flex items-center gap-2 rounded-md border border-[#14213d]/20 bg-white/75 px-3 py-1.5 text-[13px] font-medium text-[#14213d] transition-all duration-300 hover:border-amber-500/70 dark:border-amber-300/30 dark:bg-[#162240]/90 dark:text-[#f4f1ea] dark:hover:border-amber-300/70 cursor-pointer"
    >
      <span
        className={`relative flex h-6 w-6 items-center justify-center rounded-full transition-all duration-300 ${
          mounted && !isDark
            ? "bg-amber-400/25 text-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.45)]"
            : "bg-slate-700/60 text-amber-300 group-hover:bg-amber-400/20"
        }`}
      >
        <Lightbulb
          className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110 ${
            mounted && !isDark ? "fill-amber-400 text-amber-600" : "text-amber-300"
          }`}
        />
      </span>
      <span className="hidden sm:inline">
        {mounted ? (isDark ? "Gelap" : "Terang") : "Tema"}
      </span>
    </button>
  );
}
