interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono tabular-nums text-xs font-medium tracking-wider text-blue-600 dark:text-blue-400">
        {index}
      </p>
      <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
