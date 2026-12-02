"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "cover", label: "Cover" },
  { id: "profil", label: "Profil" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "skill", label: "Skill" },
  { id: "magang", label: "Magang" },
  { id: "organisasi", label: "Organisasi" },
  { id: "projek", label: "Projek" },
  { id: "sertifikat", label: "Sertifikat" },
  { id: "sosmed", label: "Sosmed" },
  { id: "kontak", label: "Kontak" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("cover");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }

      const isAtBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 24;
      if (isAtBottom) {
        setActiveId("kontak");
        return;
      }

      const triggerY = 140;
      let currentId = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          currentId = item.id;
        }
      }
      setActiveId(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#14213d]/12 bg-[#f6f2ea]/92 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0b1120]/92">
      {/* Scroll progress indicator */}
      <div className="h-[3px] w-full bg-[#14213d]/8 dark:bg-white/5">
        <div
          className="h-full bg-[#14213d] transition-[width] duration-150 dark:bg-amber-400"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#cover"
          className="flex items-center gap-2.5 text-[#14213d] dark:text-[#f4f1ea]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#14213d] font-sans text-xs font-bold tracking-normal text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]">
            LR
          </span>
          <span className="hidden sm:inline font-sans text-[15px] font-semibold tracking-normal">
            Lovita R. Putri
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative rounded-md px-3 py-1.5 text-[13px] font-medium tracking-normal transition-colors ${
                  isActive
                    ? "bg-[#14213d] font-semibold text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]"
                    : "text-[#14213d]/75 hover:bg-[#14213d]/8 hover:text-[#14213d] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Buka menu navigasi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#14213d]/15 text-[#14213d] transition-colors hover:bg-[#14213d]/10 lg:hidden dark:border-white/15 dark:text-[#f4f1ea] dark:hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#14213d]/10 bg-[#f6f2ea] px-4 py-4 lg:hidden dark:border-white/10 dark:bg-[#0b1120]">
          <nav className="grid grid-cols-3 gap-2" aria-label="Menu Mobile">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-md px-3 py-2 text-center text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? "bg-[#14213d] text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]"
                      : "border border-[#14213d]/10 text-[#14213d] hover:bg-[#14213d]/8 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
