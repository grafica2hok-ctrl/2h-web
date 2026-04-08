import WhatsAppButton from '../ui/WhatsAppButton'
import ThemeToggle from '../ui/ThemeToggle'

export default function Header({ isDark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6 sm:py-4 lg:px-8">
        <a href="#inicio" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img
            src="/logo-2h.png"
            alt="2H Impresiones"
            className="h-10 w-auto object-contain sm:h-14"
          />

          <div className="hidden min-w-0 leading-tight sm:block">
            <p className="truncate text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
              2H Impresiones
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Impresión comercial y personalizados
            </p>
          </div>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <p className="hidden text-sm text-slate-500 dark:text-slate-400 lg:block">
            ¿Necesitás ayuda?
          </p>

          <WhatsAppButton
            className="px-3 py-2.5 text-sm sm:px-5 sm:py-3 sm:text-base"
            source="header_presupuesto_rapido"
            message="Hola, quiero pedir un presupuesto. ¿Me pueden asesorar?"
          >
            <span className="sm:hidden">Cotizar</span>
            <span className="hidden sm:inline">Presupuesto rápido</span>
          </WhatsAppButton>

          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}