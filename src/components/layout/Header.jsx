import WhatsAppButton from '../ui/WhatsAppButton'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/logo-2h.png"
            alt="2H Impresiones"
            className="h-12 w-auto object-contain sm:h-14"
          />

          <div className="leading-tight">
            <p className="text-base font-bold text-slate-900 sm:text-lg">
              2H Impresiones
            </p>
            <p className="hidden text-sm text-slate-500 sm:block">
              Impresión comercial y personalizados
            </p>
          </div>
        </a>

        <div className="flex items-center gap-3">
          <p className="hidden text-sm text-slate-500 lg:block">
            ¿Necesitás ayuda?
          </p>

          <WhatsAppButton className="px-4 py-2.5 sm:px-5 sm:py-3" source="header_presupuesto_rapido" message="Hola, quiero pedir un presupuesto. ¿Me pueden asesorar?">
            Presupuesto rápido
          </WhatsAppButton>
        </div>
      </div>
    </header>
  )
}