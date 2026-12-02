"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { SmartImage } from "./SmartImage";

export interface LightboxData {
  src: string;
  title: string;
  subtitle?: string;
}

interface LightboxModalProps {
  item: LightboxData | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#faf7f2] p-4 shadow-2xl sm:p-6 dark:bg-[#111c33]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#131e3a] sm:text-xl dark:text-[#f4f1ea]">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
                {item.subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tampilan gambar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#131e3a]/15 text-[#131e3a] transition-colors hover:bg-[#131e3a] hover:text-white dark:border-white/15 dark:text-white dark:hover:bg-amber-400 dark:hover:text-[#0b1120] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#131e3a]/5 dark:bg-black/30">
          <SmartImage
            src={item.src}
            alt={item.title}
            placeholderTitle={item.title}
            placeholderHint="Tambahkan file gambar di lokasi di atas agar dapat dilihat penuh"
            className="h-full w-full"
            imgClassName="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
