"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Signal,
  Wifi,
} from "lucide-react";
import { SOCIAL_MEDIA, SocialMediaItem } from "@/data/portfolio";
import { FacebookLogo, InstagramLogo, TikTokLogo } from "./BrandIcons";
import { SmartImage } from "./SmartImage";

function PlatformIcon({ id, className }: { id: SocialMediaItem["id"]; className?: string }) {
  if (id === "instagram") return <InstagramLogo className={className} />;
  if (id === "tiktok") return <TikTokLogo className={className} />;
  return <FacebookLogo className={className} />;
}

export function SocialPhoneShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SOCIAL_MEDIA[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SOCIAL_MEDIA.length) % SOCIAL_MEDIA.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SOCIAL_MEDIA.length);
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Left Side: Platform Selector & Controls */}
      <div className="lg:col-span-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          Pilih Platform
        </p>

        <div className="mt-4 space-y-3">
          {SOCIAL_MEDIA.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#14213d] bg-[#14213d] text-[#f6f2ea] shadow-lg dark:border-amber-400 dark:bg-amber-400 dark:text-[#0b1120]"
                    : "border-[#14213d]/15 bg-white/80 text-[#14213d] hover:border-[#14213d]/45 dark:border-white/10 dark:bg-[#111c33] dark:text-[#f4f1ea] dark:hover:border-amber-300/40"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg shadow-xs">
                    <PlatformIcon id={item.id} className="h-9 w-9" />
                  </span>
                  <div>
                    <p className="font-display text-base font-extrabold">{item.platform}</p>
                    <p
                      className={`text-xs ${
                        isSelected
                          ? "text-slate-300 dark:text-[#0b1120]/80"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {item.handle}
                    </p>
                  </div>
                </div>

                <ChevronRight className="h-4 w-4 opacity-60" />
              </button>
            );
          })}
        </div>

        {/* Active Platform Details + Slide Controls */}
        <div className="mt-6 rounded-xl border border-[#14213d]/15 bg-white/75 p-5 dark:border-white/10 dark:bg-[#111c33]/85">
          <p className="text-sm font-semibold text-[#14213d] dark:text-[#f4f1ea]">
            {current.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213d] px-4 py-2.5 text-xs font-bold text-[#f6f2ea] transition-colors hover:bg-[#1e315c] dark:bg-amber-400 dark:text-[#0b1120] dark:hover:bg-amber-300"
            >
              {current.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Slide media sosial sebelumnya"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#14213d]/20 text-[#14213d] transition-colors hover:bg-[#14213d] hover:text-white dark:border-white/15 dark:text-[#f4f1ea] dark:hover:bg-amber-400 dark:hover:text-[#0b1120] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Slide media sosial berikutnya"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#14213d]/20 text-[#14213d] transition-colors hover:bg-[#14213d] hover:text-white dark:border-white/15 dark:text-[#f4f1ea] dark:hover:bg-amber-400 dark:hover:text-[#0b1120] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Tall Realistic Smartphone Frame */}
      <div className="flex flex-col items-center lg:col-span-7">
        <div className="relative flex items-center gap-3 sm:gap-5">
          {/* Side Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Geser ke kiri"
            className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#14213d]/20 bg-white/80 text-[#14213d] transition-all hover:scale-105 hover:bg-[#14213d] hover:text-white dark:border-white/15 dark:bg-[#111c33] dark:text-[#f4f1ea] dark:hover:bg-amber-400 dark:hover:text-[#0b1120] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Tall Phone Chassis (9:19 proportion) */}
          <div className="relative w-[290px] sm:w-[315px] rounded-[2.75rem] border-[7px] border-[#1c2434] bg-[#0f172a] p-2 shadow-2xl dark:border-slate-700">
            {/* Side hardware buttons */}
            <div className="absolute top-28 -left-2.5 h-10 w-1 rounded-l bg-[#1c2434] dark:bg-slate-600" />
            <div className="absolute top-42 -left-2.5 h-10 w-1 rounded-l bg-[#1c2434] dark:bg-slate-600" />
            <div className="absolute top-32 -right-2.5 h-16 w-1 rounded-r bg-[#1c2434] dark:bg-slate-600" />

            {/* Phone Screen */}
            <div className="relative flex h-[555px] sm:h-[610px] flex-col overflow-hidden rounded-[2.15rem] bg-[#f6f2ea] text-[#14213d] dark:bg-[#0b1120] dark:text-[#f4f1ea]">
              {/* Top Status Bar & Dynamic Notch */}
              <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-[#14213d]/10 bg-white/95 px-5 pt-2.5 pb-2 text-[10px] font-bold text-slate-900 dark:border-white/10 dark:bg-[#0f172a] dark:text-slate-100">
                <span>15:04</span>
                <div className="h-4 w-20 rounded-full bg-black" />
                <div className="flex items-center gap-1">
                  <Signal className="h-3 w-3" />
                  <Wifi className="h-3 w-3" />
                  <span className="rounded-sm border border-current px-1 text-[8px]">98</span>
                </div>
              </div>

              {/* Sliding Screen Viewport */}
              <div className="relative flex-1 overflow-hidden">
                <div
                  className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                  {SOCIAL_MEDIA.map((item) => (
                    <div key={item.id} className="relative h-full w-full shrink-0">
                      <SmartImage
                        src={item.screenshotPath}
                        alt={`Tampilan ${item.platform} ${item.displayName}`}
                        placeholderTitle={`Screenshot ${item.platform}`}
                        placeholderHint="Masukkan tangkapan layar profil HP (rasio vertikal 9:16)"
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover object-top"
                      />

                      {/* Bottom Floating App Strip inside Phone */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-10 pb-3.5 text-white">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                              <PlatformIcon id={item.id} className="h-4 w-4 shrink-0" />
                              {item.platform}
                            </span>
                            <p className="truncate text-[11px] text-slate-200">{item.handle}</p>
                          </div>

                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-[#14213d] shadow transition-transform hover:scale-105"
                          >
                            Kunjungi
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Home Bar */}
              <div className="flex shrink-0 items-center justify-between border-t border-[#14213d]/10 bg-white/95 px-5 py-2 dark:border-white/10 dark:bg-[#0f172a]">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="text-[10px] font-bold text-slate-500 hover:text-[#14213d] dark:text-slate-400 dark:hover:text-amber-300 cursor-pointer"
                >
                  ← Prev
                </button>
                <div className="h-1 w-20 rounded-full bg-slate-400/70" />
                <button
                  type="button"
                  onClick={handleNext}
                  className="text-[10px] font-bold text-slate-500 hover:text-[#14213d] dark:text-slate-400 dark:hover:text-amber-300 cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>

          {/* Side Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Geser ke kanan"
            className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#14213d]/20 bg-white/80 text-[#14213d] transition-all hover:scale-105 hover:bg-[#14213d] hover:text-white dark:border-white/15 dark:bg-[#111c33] dark:text-[#f4f1ea] dark:hover:bg-amber-400 dark:hover:text-[#0b1120] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Clickable Slide Indicator Bars */}
        <div className="mt-5 flex items-center gap-2">
          {SOCIAL_MEDIA.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Tampilkan slide ${item.platform}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? "w-8 bg-[#14213d] dark:bg-amber-400"
                  : "w-2 bg-[#14213d]/25 hover:bg-[#14213d]/50 dark:bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
