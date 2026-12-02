interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  inverted?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3">
        <span
          className={`h-px w-8 ${
            inverted ? "bg-amber-300/60" : "bg-[#14213d]/30 dark:bg-amber-300/45"
          }`}
        />
        <span
          className={`text-xs font-bold uppercase tracking-[0.2em] ${
            inverted
              ? "text-amber-300"
              : "text-[#14213d]/70 dark:text-amber-300"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
          inverted
            ? "text-[#f6f2ea]"
            : "text-[#14213d] dark:text-[#f4f1ea]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-2.5 max-w-2xl text-sm leading-relaxed sm:text-base ${
            inverted
              ? "text-slate-300"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
