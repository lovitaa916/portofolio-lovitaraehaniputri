"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ImagePlus } from "lucide-react";

interface SmartImageProps {
  src: string;
  alt: string;
  placeholderTitle: string;
  placeholderHint?: string;
  className?: string;
  imgClassName?: string;
  compact?: boolean;
  darkSurface?: boolean;
}

const FALLBACK_EXTENSIONS = [".jpg", ".png", ".jpeg", ".webp", ".JPG", ".JPEG"];

export function SmartImage({
  src,
  alt,
  placeholderTitle,
  placeholderHint,
  className = "",
  imgClassName = "h-full w-full object-cover",
  compact = false,
  darkSurface = false,
}: SmartImageProps) {
  const candidates = useMemo(() => {
    const match = src.match(/^(.*?)(\.[a-zA-Z0-9]+)$/);
    if (!match) return [src];
    const base = match[1];
    const originalExt = match[2].toLowerCase();
    const others = FALLBACK_EXTENSIONS.filter((ext) => ext !== originalExt).map(
      (ext) => `${base}${ext}`
    );
    return [src, ...others];
  }, [src]);

  const [candidateIndex, setCandidateIndex] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setCandidateIndex(0);
  }, [src]);

  const activeSrc = candidates[candidateIndex];
  const hasError = candidateIndex >= candidates.length;

  useEffect(() => {
    if (hasError) return;
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setCandidateIndex((prev) => prev + 1);
    }
  }, [activeSrc, hasError]);

  if (hasError) {
    const fileName = src.split("/").pop() || src;
    return (
      <div
        className={`flex flex-col items-center justify-center border border-dashed text-center transition-colors ${
          darkSurface
            ? "border-white/25 bg-white/[0.04] text-white"
            : "border-[#14213d]/25 bg-[#ece7dc]/60 text-[#14213d] dark:border-white/20 dark:bg-white/[0.04] dark:text-[#f4f1ea]"
        } ${compact ? "p-2" : "p-5"} ${className}`}
      >
        <div
          className={`flex items-center justify-center rounded-lg border ${
            darkSurface
              ? "border-amber-300/30 bg-amber-300/10 text-amber-300"
              : "border-[#14213d]/15 bg-white/80 text-[#14213d] dark:border-amber-300/25 dark:bg-white/10 dark:text-amber-300"
          } ${compact ? "mb-1 h-7 w-7" : "mb-3 h-10 w-10"}`}
        >
          <ImagePlus className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
        </div>
        {!compact ? (
          <>
            <p className="text-xs font-bold tracking-tight">{placeholderTitle}</p>
            <p
              className={`mt-1.5 rounded px-2 py-0.5 font-mono text-[10px] ${
                darkSurface
                  ? "bg-white/10 text-amber-200"
                  : "bg-[#14213d]/8 text-[#14213d]/80 dark:bg-white/10 dark:text-amber-200"
              }`}
            >
              public{src}
            </p>
            {placeholderHint && (
              <p
                className={`mt-1.5 max-w-[220px] text-[11px] leading-snug ${
                  darkSurface ? "text-slate-300" : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {placeholderHint}
              </p>
            )}
          </>
        ) : (
          <p className="max-w-full truncate font-mono text-[9px] opacity-75">{fileName}</p>
        )}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={activeSrc}
      alt={alt}
      onError={() => setCandidateIndex((prev) => prev + 1)}
      className={`${imgClassName} ${className}`}
    />
  );
}
