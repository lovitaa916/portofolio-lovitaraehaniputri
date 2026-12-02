"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";
import { SoftSkillItem, TechnicalSkill } from "@/data/portfolio";

export type SelectedSkill =
  | { kind: "tech"; data: TechnicalSkill }
  | { kind: "soft"; data: SoftSkillItem }
  | null;

interface SkillDetailModalProps {
  skill: SelectedSkill;
  onClose: () => void;
}

export function SkillDetailModal({ skill, onClose }: SkillDetailModalProps) {
  useEffect(() => {
    if (!skill) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [skill, onClose]);

  if (!skill) return null;

  const isTech = skill.kind === "tech";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={skill.data.name}
    >
      <div
        className="animate-pop-in relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#14213d]/15 bg-[#f6f2ea] p-6 shadow-2xl dark:border-amber-400/25 dark:bg-[#111c33]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#14213d]/10 pb-4 dark:border-white/10">
          <div className="flex items-center gap-3.5">
            {isTech ? (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#14213d]/12 bg-white p-2 shadow-xs dark:border-white/15 dark:bg-white/95">
                <img
                  src={skill.data.logoPath}
                  alt={`Logo ${skill.data.name}`}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-600 dark:text-amber-300">
                <CheckCircle2 className="h-6 w-6" />
              </div>
            )}

            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-700 dark:text-amber-300">
                {isTech ? `Software & Teknologi • ${skill.data.category}` : "Soft Skill"}
              </span>
              <h3 className="font-display text-xl font-extrabold text-[#14213d] dark:text-[#f4f1ea]">
                {skill.data.name}
              </h3>
              {isTech && (
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {skill.data.level}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail keahlian"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#14213d]/15 text-[#14213d] transition-colors hover:bg-[#14213d] hover:text-white dark:border-white/15 dark:text-white dark:hover:bg-amber-400 dark:hover:text-[#0b1120] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Kemampuan
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#14213d] dark:text-slate-200">
              {skill.data.description}
            </p>
          </div>

          <div className="rounded-xl border border-[#14213d]/12 bg-white/80 p-4 dark:border-white/10 dark:bg-[#0b1120]/70">
            <p className="text-xs font-bold uppercase tracking-wider text-[#14213d] dark:text-amber-300">
              Penerapan Nyata
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {isTech ? skill.data.usage : skill.data.example}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
