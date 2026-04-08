export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  const alignment =
    align === 'center' ? 'mx-auto text-center items-center' : 'items-start'

  return (
    <div className={`flex max-w-2xl flex-col gap-2.5 sm:gap-3 ${alignment}`}>
      <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300 sm:px-4 sm:py-2 sm:text-xs">
        {eyebrow}
      </span>

      <h2 className="text-[28px] font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
        {title}
      </h2>

      <p className="text-[15px] leading-6 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-7">
        {description}
      </p>
    </div>
  )
}
