import { MoonStar, SunMedium } from 'lucide-react'

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
      aria-pressed={isDark}
      title={isDark ? 'Modo claro' : 'Modo oscuro'}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-300 bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800 sm:h-[52px] sm:w-[52px]"
    >
      {isDark ? <SunMedium size={17} /> : <MoonStar size={17} />}
    </button>
  )
}