interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  title,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'mx-auto text-center' : '';

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <p className="font-mono tabular-nums text-xs font-medium tracking-wider text-blue-600 dark:text-blue-400">
        {index}
      </p>
      <h2 className="font-display mt-2.5 text-3xl font-bold tracking-tight text-balance text-slate-900 dark:text-white sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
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
