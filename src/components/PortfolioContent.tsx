"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Send,
  ZoomIn,
} from "lucide-react";
import { GmailLogo, LinkedInLogo, WhatsAppLogo } from "./BrandIcons";
import {
  CERTIFICATES,
  EDUCATIONS,
  INTERNSHIPS,
  ORGANIZATIONS,
  PROFILE,
  PROJECTS,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
} from "@/data/portfolio";
import { LightboxData, LightboxModal } from "./LightboxModal";
import { Navbar } from "./Navbar";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SelectedSkill, SkillDetailModal } from "./SkillDetailModal";
import { SmartImage } from "./SmartImage";
import { SocialPhoneShowcase } from "./SocialPhoneShowcase";

type SkillFilter = "Semua" | "Web" | "Data" | "Tools" | "Mobile & Desain";
type ProjectFilter = "Semua" | "Web Development" | "Data & Visualisasi";
type CertFilter = "Semua" | "Magang" | "Pelatihan" | "Organisasi & Panitia" | "Seminar";

const TICKER_ITEMS = [
  "MANAJEMEN INFORMATIKA",
  "UNIVERSITAS RIAU",
  "WEB DEVELOPMENT",
  "LARAVEL & PHP",
  "PYTHON & DATA ANALYTICS",
  "TABLEAU VISUALIZATION",
  "UI PUBLIKASI",
  "IPK 3,75 / 4,00",
];

export function PortfolioContent() {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>("Semua");
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("Semua");
  const [certFilter, setCertFilter] = useState<CertFilter>("Semua");
  const [certSlideIndex, setCertSlideIndex] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SelectedSkill>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [senderName, setSenderName] = useState("");
  const [senderMessage, setSenderMessage] = useState("");

  const filteredSkills =
    skillFilter === "Semua"
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((s) => s.category === skillFilter);

  const filteredProjects =
    projectFilter === "Semua"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  const filteredCertificates =
    certFilter === "Semua"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  const certSlides: (typeof CERTIFICATES)[] = [];
  for (let i = 0; i < filteredCertificates.length; i += 5) {
    certSlides.push(filteredCertificates.slice(i, i + 5));
  }
  const activeCertSlide = Math.min(certSlideIndex, Math.max(0, certSlides.length - 1));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo Lovita, saya ${senderName || "pengunjung portofolio"}. ${senderMessage || "Saya tertarik berdiskusi mengenai peluang kerja/kolaborasi."
      }`;
    window.open(
      `https://wa.me/6285262565503?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f6f2ea] text-[#14213d] transition-colors duration-300 dark:bg-[#0b1120] dark:text-[#f4f1ea]">
      <Navbar />

      <main>
        {/* ================= BAND 1: Cover / HERO ================= */}
        <section
          id="cover"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#14213d]/65 dark:text-amber-300">
                <span></span>
                <span className="h-px w-8 bg-[#14213d]/30 dark:bg-amber-300/40" />
                <span></span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[#14213d] sm:text-6xl dark:text-[#f4f1ea]">
                {PROFILE.name}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                {PROFILE.headline} Lulusan{" "}
                <span className="font-semibold text-[#14213d] underline decoration-amber-500/60 decoration-2 underline-offset-4 dark:text-white">
                  D3 Manajemen Informatika, {PROFILE.university}
                </span>{" "}
                dengan fokus pada pengembangan website, basis data, dan visualisasi data.
              </p>

              {/* Editorial action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projek"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#14213d] px-6 py-3 text-sm font-bold text-[#f6f2ea] transition-all hover:bg-[#1e315c] dark:bg-amber-400 dark:text-[#0b1120] dark:hover:bg-amber-300"
                >
                  Lihat Projek
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#kontak"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#14213d]/25 bg-transparent px-5 py-3 text-sm font-bold text-[#14213d] transition-colors hover:border-[#14213d] hover:bg-[#14213d]/5 dark:border-white/20 dark:text-[#f4f1ea] dark:hover:border-amber-300"
                >
                  Hubungi Saya
                </a>

                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#14213d]/20 px-4 py-3 text-sm font-semibold text-[#14213d] transition-colors hover:border-[#14213d] hover:bg-[#14213d]/5 dark:border-white/15 dark:text-slate-200 dark:hover:border-amber-300 dark:hover:text-amber-300"
                  title="Buka CV PDF di tab baru"
                >
                  <FileText className="h-4 w-4" />
                  Lihat CV
                </a>
              </div>

              {/* Clean hairline metadata strip (non-card) */}
              <div className="mt-10 grid grid-cols-3 border-y border-[#14213d]/15 py-4 dark:border-white/15">
                <div className="pr-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    IPK Akhir
                  </p>
                  <p className="mt-0.5 font-display text-xl font-extrabold text-[#14213d] sm:text-2xl dark:text-amber-300">
                    3,75 / 4,00
                  </p>
                </div>
                <div className="border-x border-[#14213d]/15 px-4 dark:border-white/15">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Magang
                  </p>
                  <p className="mt-0.5 font-display text-xl font-extrabold text-[#14213d] sm:text-2xl dark:text-amber-300">
                    2 Instansi
                  </p>
                </div>
                <div className="pl-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Lokasi
                  </p>
                  <p className="mt-0.5 font-display text-base font-extrabold text-[#14213d] sm:text-lg dark:text-amber-300">
                    Pekanbaru, Riau
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Architectural Portrait Frame */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm">
                {/* Offset solid navy backing block */}
                <div className="absolute top-3 left-3 h-full w-full rounded-xl bg-[#14213d] dark:bg-amber-400/25" />

                <div className="relative overflow-hidden rounded-xl border border-[#14213d]/20 bg-[#efe9dc] dark:border-white/15 dark:bg-[#111c33]">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <SmartImage
                      src={PROFILE.heroImage}
                      alt={`Foto ${PROFILE.name}`}
                      placeholderTitle="Foto Utama / Cover"
                      placeholderHint="Disarankan foto wisuda atau foto formal rasio 4:5"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#14213d]/12 bg-[#f6f2ea] px-4 py-2.5 text-xs dark:border-white/10 dark:bg-[#162240]">
                    <span className="font-bold text-[#14213d] dark:text-[#f4f1ea]">
                      {PROFILE.university}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-amber-300">
                      2023 — 2026
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE TICKER BAND ================= */}
        <div className="overflow-hidden border-y border-[#14213d]/15 bg-[#14213d] py-3 text-[#f6f2ea] dark:border-white/10 dark:bg-[#162240]">
          <div className="animate-marquee items-center gap-8 text-xs font-bold uppercase tracking-[0.24em]">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-amber-400" />
              </span>
            ))}
          </div>
        </div>

        {/* ================= BAND 2: Profil (DEEP NAVY CONTRAST) ================= */}
        <section
          id="profil"
          className="scroll-mt-16 bg-[#14213d] py-16 text-[#f6f2ea] sm:py-24 dark:bg-[#0f172a]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Profil"
                title="Tentang Saya"
                description="Latar belakang akademik, kompetensi inti, dan kontak langsung."
                inverted
              />

              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl border border-white/15">
                    <SmartImage
                      src={PROFILE.aboutImage}
                      alt="Foto Profil Lovita Raehani Putri"
                      placeholderTitle="Foto Profil"
                      placeholderHint="Foto bebas rapi untuk bagian Tentang Saya"
                      darkSurface
                      className="h-full w-full"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-slate-200 sm:text-xl sm:leading-relaxed">
                    {PROFILE.summary}
                  </p>

                  {/* Structured Hairline Contact Rows */}
                  <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex w-full items-center justify-between py-4 text-left transition-colors hover:text-amber-300 cursor-pointer"
                    >
                      <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-300">
                        <GmailLogo className="h-6 w-6 shrink-0" />
                        Email
                      </span>
                      <span className="flex items-center gap-2 text-sm font-semibold sm:text-base">
                        {PROFILE.email}
                        {copiedEmail ? (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">
                            <Check className="h-3 w-3" /> Disalin
                          </span>
                        ) : (
                          <Copy className="h-3.5 w-3.5 opacity-60" />
                        )}
                      </span>
                    </button>

                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-4 transition-colors hover:text-amber-300"
                    >
                      <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-300">
                        <WhatsAppLogo className="h-6 w-6 shrink-0" />
                        WhatsApp
                      </span>
                      <span className="flex items-center gap-2 text-sm font-semibold sm:text-base">
                        {PROFILE.phone}
                        <ArrowUpRight className="h-4 w-4 opacity-60" />
                      </span>
                    </a>

                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-4 transition-colors hover:text-amber-300"
                    >
                      <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-300">
                        <LinkedInLogo className="h-6 w-6 shrink-0" />
                        LinkedIn
                      </span>
                      <span className="flex items-center gap-2 text-sm font-semibold sm:text-base">
                        {PROFILE.linkedin}
                        <ArrowUpRight className="h-4 w-4 opacity-60" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= BAND 3: Pendidikan ================= */}
        <section id="pendidikan" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Pendidikan"
                title="Riwayat Akademik"
                description="Fondasi pendidikan di Rekayasa Perangkat Lunak dan Manajemen Informatika."
              />

              <div className="grid gap-8 lg:grid-cols-2">
                {EDUCATIONS.map((edu) => (
                  <article
                    key={edu.id}
                    className="flex flex-col justify-between rounded-xl border border-[#14213d]/15 bg-white/75 p-6 transition-colors hover:border-[#14213d]/35 dark:border-white/10 dark:bg-[#111c33]/85"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#14213d]/10 pb-4 dark:border-white/10">
                        <span className="font-mono text-xs font-bold text-slate-500 dark:text-amber-300">
                          {edu.period}
                        </span>
                        <span className="rounded bg-[#14213d] px-2.5 py-1 text-xs font-bold text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]">
                          {edu.achievementLabel}: {edu.achievementValue}
                        </span>
                      </div>

                      <div className="mt-5 flex items-center gap-4">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#14213d]/12 bg-white p-1.5 dark:border-white/10 dark:bg-[#162240]">
                          <SmartImage
                            src={edu.logoPath}
                            alt={`Logo ${edu.institution}`}
                            placeholderTitle="Logo"
                            compact
                            className="h-full w-full rounded"
                            imgClassName="h-full w-full object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-extrabold text-[#14213d] dark:text-[#f4f1ea]">
                            {edu.institution}
                          </h3>
                          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                            {edu.major}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {edu.description}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {edu.photos.map((photo) => (
                        <button
                          key={photo.path}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: photo.path,
                              title: edu.institution,
                              subtitle: photo.caption,
                            })
                          }
                          className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-[#14213d]/12 text-left dark:border-white/10 cursor-pointer"
                        >
                          <SmartImage
                            src={photo.path}
                            alt={photo.caption}
                            placeholderTitle="Foto Kegiatan"
                            placeholderHint="Klik setelah upload untuk perbesar"
                            className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-md bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100">
                            <ZoomIn className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= BAND 4: SKILL (WARM SAND SURFACE) ================= */}
        <section
          id="skill"
          className="scroll-mt-16 border-y border-[#14213d]/10 bg-[#ebe5d9] py-16 sm:py-24 dark:border-white/10 dark:bg-[#111c33]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Keahlian"
                title="Software & Soft Skills"
                description="Perangkat pengembangan web, analisis data, dan kemampuan kolaborasi yang saya kuasai."
              />

              <div className="grid gap-10 lg:grid-cols-12">
                {/* Technical Skills */}
                <div className="lg:col-span-8">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-[#14213d] dark:text-[#f4f1ea]">
                      Software & Teknologi
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {(["Semua", "Web", "Data", "Tools", "Mobile & Desain"] as SkillFilter[]).map(
                        (cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSkillFilter(cat)}
                            className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${skillFilter === cat
                              ? "bg-[#14213d] text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]"
                              : "border border-[#14213d]/15 bg-[#f6f2ea]/80 text-[#14213d]/75 hover:border-[#14213d]/40 dark:border-white/10 dark:bg-[#0b1120]/60 dark:text-slate-300"
                              }`}
                          >
                            {cat}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {filteredSkills.map((skill) => (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill({ kind: "tech", data: skill })}
                        className="group flex items-center justify-between gap-3 rounded-lg border border-[#14213d]/12 bg-[#f6f2ea] p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#14213d]/50 hover:shadow-md dark:border-white/10 dark:bg-[#0b1120]/80 dark:hover:border-amber-400/60 cursor-pointer"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#14213d]/10 bg-white p-1.5 shadow-xs transition-transform duration-200 group-hover:scale-105 dark:border-white/15 dark:bg-white/95">
                            <img
                              src={skill.logoPath}
                              alt={`Logo ${skill.name}`}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#14213d] dark:text-[#f4f1ea]">
                              {skill.name}
                            </p>
                            <p className="truncate text-[11px] text-slate-600 dark:text-slate-400">
                              {skill.level}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#14213d]/35 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#14213d] dark:text-slate-500 dark:group-hover:text-amber-300" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Soft Skills Editorial Index */}
                <div className="lg:col-span-4">
                  <h3 className="mb-5 font-display text-lg font-extrabold uppercase tracking-wide text-[#14213d] dark:text-[#f4f1ea]">
                    Soft Skills
                  </h3>
                  <ul className="divide-y divide-[#14213d]/15 border-y border-[#14213d]/15 dark:divide-white/12 dark:border-white/12">
                    {SOFT_SKILLS.map((soft) => (
                      <li key={soft.name}>
                        <button
                          type="button"
                          onClick={() => setSelectedSkill({ kind: "soft", data: soft })}
                          className="group flex w-full items-center justify-between px-2 py-3 text-left text-sm font-semibold text-[#14213d] transition-all hover:bg-[#14213d]/6 hover:pl-3 dark:text-slate-200 dark:hover:bg-white/5 cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <Check className="h-4 w-4 text-[#14213d]/60 transition-colors group-hover:text-[#14213d] dark:text-amber-300" />
                            {soft.name}
                          </span>
                          <span className="text-[11px] font-medium text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 dark:text-amber-300">
                            Detail →
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= BAND 5: MAGANG ================= */}
        <section id="magang" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Pengalaman Kerja"
                title="Pengalaman Magang"
                description="Terlibat langsung dalam pengembangan website company profile serta pengelolaan arsip dan data."
              />

              <div className="divide-y divide-[#14213d]/15 border-y border-[#14213d]/15 dark:divide-white/12 dark:border-white/12">
                {INTERNSHIPS.map((intern) => (
                  <article
                    key={intern.id}
                    className="grid gap-8 py-10 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded bg-[#14213d] px-2.5 py-1 text-xs font-bold text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]">
                          {intern.period}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-extrabold text-[#14213d] dark:text-[#f4f1ea]">
                        {intern.company}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-amber-700 dark:text-amber-300">
                        {intern.role}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {intern.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#14213d] dark:bg-amber-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                      {intern.photos.map((photo) => (
                        <button
                          key={photo.path}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: photo.path,
                              title: intern.company,
                              subtitle: photo.caption,
                            })
                          }
                          className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-[#14213d]/15 text-left dark:border-white/12 cursor-pointer"
                        >
                          <SmartImage
                            src={photo.path}
                            alt={photo.caption}
                            placeholderTitle="Foto Magang"
                            className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-md bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100">
                            <ZoomIn className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= BAND 6: ORGANISASI (DEEP NAVY CONTRAST) ================= */}
        <section
          id="organisasi"
          className="scroll-mt-16 bg-[#14213d] py-16 text-[#f6f2ea] sm:py-24 dark:bg-[#0f172a]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Organisasi"
                title="Aktivitas Kemahasiswaan"
                description="Kontribusi aktif dalam kepengurusan Himpunan Mahasiswa Jurusan Ilmu Komputer (HIMALKOM) Universitas Riau."
                inverted
              />

              <div className="grid gap-8 lg:grid-cols-2">
                {ORGANIZATIONS.map((org) => (
                  <article
                    key={org.id}
                    className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.04] p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                          {org.division}
                        </span>
                        <span className="font-mono text-xs text-slate-300">{org.period}</span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-extrabold text-white">
                        {org.role}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-300">{org.organization}</p>

                      <ul className="mt-4 space-y-2">
                        {org.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-amber-300" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-2.5">
                      {org.photos.map((photo) => (
                        <button
                          key={photo.path}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: photo.path,
                              title: `${org.division} — ${org.role}`,
                              subtitle: photo.caption,
                            })
                          }
                          className="group relative aspect-square overflow-hidden rounded-lg border border-white/15 cursor-pointer"
                        >
                          <SmartImage
                            src={photo.path}
                            alt={photo.caption}
                            placeholderTitle="Foto"
                            compact
                            darkSurface
                            className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                          />
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= BAND 7: PROJEK ================= */}
        <section id="projek" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <SectionHeading
                  eyebrow="Projek"
                  title="Karya & Studi Kasus"
                  description="Aplikasi web, website portofolio modern, serta dashboard visualisasi & analisis data."
                />

                <div className="mb-10 flex flex-wrap gap-1.5">
                  {(["Semua", "Web Development", "Data & Visualisasi"] as ProjectFilter[]).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setProjectFilter(cat)}
                        className={`rounded-md px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${projectFilter === cat
                          ? "bg-[#14213d] text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]"
                          : "border border-[#14213d]/15 bg-white/70 text-[#14213d]/75 hover:border-[#14213d]/40 dark:border-white/10 dark:bg-[#111c33] dark:text-slate-300"
                          }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#14213d]/15 bg-white/80 transition-all hover:border-[#14213d]/40 dark:border-white/10 dark:bg-[#111c33]/90"
                  >
                    {/* Minimal window bar */}
                    <div className="flex items-center justify-between border-b border-[#14213d]/10 bg-[#efe9dc]/80 px-4 py-2 text-[11px] font-semibold dark:border-white/10 dark:bg-[#162240]">
                      <span className="text-[#14213d]/75 dark:text-amber-300">
                        {project.category}
                      </span>
                      <span className="font-mono text-slate-600 dark:text-slate-300">
                        {project.year}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: project.imagePath,
                          title: project.title,
                          subtitle: project.summary,
                        })
                      }
                      className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#14213d]/10 text-left dark:border-white/10 cursor-pointer"
                    >
                      <SmartImage
                        src={project.imagePath}
                        alt={project.title}
                        placeholderTitle={`Screenshot ${project.title}`}
                        placeholderHint="Klik untuk pratinjau ukuran penuh"
                        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-md bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                        <ZoomIn className="h-3 w-3" /> Perbesar
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-xl font-extrabold text-[#14213d] dark:text-[#f4f1ea]">
                            {project.title}
                          </h3>
                          <span className="font-mono text-xs text-slate-400">
                            {project.year}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.summary}
                        </p>

                        <ul className="mt-3 space-y-1.5">
                          {project.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#14213d]/55 dark:bg-amber-400/70" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#14213d]/10 pt-4 dark:border-white/10">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[#14213d]/15 bg-[#f6f2ea] px-2.5 py-1 text-[11px] font-bold text-[#14213d] dark:border-white/10 dark:bg-[#0b1120] dark:text-amber-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= BAND 8: Sertifikat (WARM SAND SURFACE) ================= */}
        <section
          id="sertifikat"
          className="scroll-mt-16 border-t border-[#14213d]/10 bg-[#ebe5d9] py-16 sm:py-24 dark:border-white/10 dark:bg-[#111c33]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <SectionHeading
                  eyebrow="Sertifikat"
                  title="Sertifikat & Penghargaan"
                  description="Klik kartu sertifikat untuk melihat pratinjau penuh."
                />

                <div className="mb-10 flex flex-wrap gap-1.5">
                  {(
                    [
                      "Semua",
                      "Magang",
                      "Pelatihan",
                      "Organisasi & Panitia",
                      "Seminar",
                    ] as CertFilter[]
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCertFilter(cat);
                        setCertSlideIndex(0);
                      }}
                      className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${certFilter === cat
                        ? "bg-[#14213d] text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]"
                        : "border border-[#14213d]/15 bg-[#f6f2ea]/80 text-[#14213d]/75 hover:border-[#14213d]/40 dark:border-white/10 dark:bg-[#0b1120]/60 dark:text-slate-300"
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateX(-${activeCertSlide * 100}%)` }}
                >
                  {certSlides.map((slideCerts, slideIdx) => (
                    <div
                      key={`cert-slide-${slideIdx}`}
                      className="grid w-full shrink-0 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
                    >
                      {slideCerts.map((cert) => (
                        <button
                          key={cert.id}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: cert.imagePath,
                              title: cert.title,
                              subtitle: `${cert.issuer} • ${cert.date}`,
                            })
                          }
                          className="group flex flex-col overflow-hidden rounded-lg border border-[#14213d]/12 bg-[#f6f2ea] text-left transition-all hover:border-[#14213d]/40 dark:border-white/10 dark:bg-[#0b1120]/85 cursor-pointer"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#14213d]/10 dark:border-white/10">
                            <SmartImage
                              src={cert.imagePath}
                              alt={cert.title}
                              placeholderTitle={cert.title}
                              placeholderHint="Masukkan foto/scan sertifikat"
                              className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="absolute top-2 right-2 rounded bg-[#14213d]/90 px-2 py-0.5 text-[9px] font-bold text-white dark:bg-[#0b1120]/90 dark:text-amber-300">
                              {cert.category}
                            </span>
                          </div>
                          <div className="flex flex-1 flex-col justify-between p-3.5">
                            <div>
                              <h3 className="line-clamp-2 font-display text-xs font-bold leading-snug text-[#14213d] sm:text-sm dark:text-[#f4f1ea]">
                                {cert.title}
                              </h3>
                              <p className="mt-1 line-clamp-1 text-[11px] text-slate-600 dark:text-slate-400">
                                {cert.issuer}
                              </p>
                            </div>
                            <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-[#14213d]/75 dark:text-amber-300/90">
                              <span className="inline-flex items-center gap-1">
                                <Award className="h-3 w-3" /> {cert.date}
                              </span>
                              <span className="inline-flex items-center gap-1 opacity-70 group-hover:opacity-100">
                                Lihat <ZoomIn className="h-3 w-3" />
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {certSlides.length > 1 && (
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {certSlides.map((_, idx) => (
                      <button
                        key={`cert-dot-${idx}`}
                        type="button"
                        onClick={() => setCertSlideIndex(idx)}
                        aria-label={`Tampilkan halaman sertifikat berikutnya`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${idx === activeCertSlide
                          ? "w-8 bg-[#14213d] dark:bg-amber-400"
                          : "w-2.5 bg-[#14213d]/25 hover:bg-[#14213d]/50 dark:bg-white/25"
                          }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCertSlideIndex(
                          (prev) => (prev - 1 + certSlides.length) % certSlides.length
                        )
                      }
                      aria-label="Sertifikat sebelumnya"
                      className="inline-flex items-center gap-1 rounded-md border border-[#14213d]/20 bg-[#f6f2ea] px-3 py-1.5 text-xs font-bold text-[#14213d] transition-colors hover:bg-[#14213d] hover:text-white dark:border-white/15 dark:bg-[#0b1120] dark:text-[#f4f1ea] dark:hover:bg-amber-400 dark:hover:text-[#0b1120] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Sebelumnya
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCertSlideIndex((prev) => (prev + 1) % certSlides.length)
                      }
                      aria-label="Sertifikat berikutnya"
                      className="inline-flex items-center gap-1 rounded-md border border-[#14213d]/20 bg-[#f6f2ea] px-3 py-1.5 text-xs font-bold text-[#14213d] transition-colors hover:bg-[#14213d] hover:text-white dark:border-white/15 dark:bg-[#0b1120] dark:text-[#f4f1ea] dark:hover:bg-amber-400 dark:hover:text-[#0b1120] cursor-pointer"
                    >
                      Selanjutnya
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </section>

        {/* ================= BAND 9: MEDIA SOSIAL (PHONE SLIDER) ================= */}
        <section id="sosmed" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Media Sosial"
                title="Ikuti Aktivitas Saya"
                description="Klik platform atau geser tombol panah untuk berpindah tampilan Instagram, TikTok, dan Facebook."
              />

              <SocialPhoneShowcase />
            </Reveal>
          </div>
        </section>

        {/* ================= BAND 10: Kontak & FOOTER (DEEP NAVY) ================= */}
        <section
          id="kontak"
          className="scroll-mt-16 bg-[#14213d] py-16 text-[#f6f2ea] sm:py-24 dark:bg-[#090e1a]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Kontak"
                title="Mari Bekerja Sama"
                description="Terbuka untuk kesempatan kerja di bidang Web Development, Administrasi IT, dan Pengolahan Data."
                inverted
              />

              <div className="grid gap-10 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-6">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.04] p-4 transition-colors hover:border-amber-300/60"
                  >
                    <span className="flex items-center gap-3.5 text-sm font-semibold">
                      <GmailLogo className="h-7 w-7 shrink-0" />
                      <span>{PROFILE.email}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.04] p-4 transition-colors hover:border-amber-300/60"
                  >
                    <span className="flex items-center gap-3.5 text-sm font-semibold">
                      <WhatsAppLogo className="h-7 w-7 shrink-0" />
                      <span>{PROFILE.phone} (WhatsApp)</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.04] p-4 transition-colors hover:border-amber-300/60"
                  >
                    <span className="flex items-center gap-3.5 text-sm font-semibold">
                      <LinkedInLogo className="h-7 w-7 shrink-0" />
                      <span>LinkedIn — {PROFILE.linkedin}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                </div>

                <form
                  onSubmit={handleSendWhatsApp}
                  className="rounded-xl border border-white/15 bg-white/[0.05] p-6 lg:col-span-6"
                >
                  <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
                    <WhatsAppLogo className="h-6 w-6 shrink-0" />
                    Kirim Pesan Cepat ke WhatsApp
                  </h3>
                  <div className="mt-4 space-y-3.5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1 block text-xs font-semibold text-slate-300"
                      >
                        Nama Anda / Instansi
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Contoh: HRD PT. Maju Jaya"
                        className="w-full rounded-lg border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1 block text-xs font-semibold text-slate-300"
                      >
                        Pesan
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={senderMessage}
                        onChange={(e) => setSenderMessage(e.target.value)}
                        placeholder="Tulis pesan singkat..."
                        className="w-full rounded-lg border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-[#0b1120] transition-colors hover:bg-amber-300 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Kirim Pesan WhatsApp
                    </button>
                  </div>
                </form>
              </div>
            </Reveal>

            <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-center sm:flex-row sm:text-left">
              <div>
                <p className="font-display text-base font-extrabold text-white">
                  Terima kasih telah berkunjung — {PROFILE.name}
                </p>
              </div>
              <a
                href="#cover"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-amber-300 hover:text-amber-300"
              >
                Kembali ke Atas <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </footer>
          </div>
        </section>
      </main>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
      <SkillDetailModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
    </div>
  );
}
