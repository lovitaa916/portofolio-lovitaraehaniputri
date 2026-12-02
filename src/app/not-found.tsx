import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f6f2ea] px-6 text-center text-[#14213d] dark:bg-[#0b1120] dark:text-[#f4f1ea]">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-300">
        404 — Halaman Tidak Ditemukan
      </p>
      <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
        Halaman tidak tersedia
      </h1>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-[#14213d] px-5 py-2.5 text-sm font-bold text-[#f6f2ea] dark:bg-amber-400 dark:text-[#0b1120]"
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}
