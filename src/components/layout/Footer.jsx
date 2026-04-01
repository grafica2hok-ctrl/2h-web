import {
  ChevronUp,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock3,
  ExternalLink,
} from 'lucide-react'

function FooterColumn({ title, children }) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/80">
        {title}
      </h3>
      <div className="space-y-3 text-sm leading-6 text-slate-300">{children}</div>
    </div>
  )
}

function FooterTextLink({ href, children, external = false }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="flex w-fit items-center gap-2 text-slate-300 transition hover:text-white"
    >
      <span>{children}</span>
      {external && <ExternalLink size={14} className="opacity-70" />}
    </a>
  )
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="relative mt-10 bg-black text-white">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Volver arriba"
        className="absolute left-1/2 top-0 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-amber-300 text-white shadow-2xl shadow-amber-400/30 transition-all duration-300 hover:scale-105 hover:bg-amber-300 hover:text-black cursor-pointer"
      >
        <ChevronUp size={22} strokeWidth={2.5} />
        <span className="mt-1 text-lg font-bold leading-none">Arriba</span>
      </button>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 sm:pb-12 sm:pt-24 lg:px-8 lg:pt-28">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <img
                src="/logo-2h.png"
                alt="2H Impresiones"
                className="h-14 w-auto object-contain sm:h-16"
              />

              <div>
                <p className="text-2xl font-bold tracking-tight text-white">
                  2H Impresiones
                </p>
                <p className="text-sm text-slate-400">
                  Impresión comercial, cartelería y personalizados
                </p>
              </div>
            </div>

            <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Trabajamos con empresas, emprendedores y negocios que buscan una
              imagen más profesional, una atención clara y soluciones gráficas
              bien resueltas.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70">
              Contacto rápido
            </p>

            <div className="mt-5 space-y-4 text-sm text-slate-300">
              <a
                href="https://wa.me/3816573301"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 transition hover:text-white"
              >
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <span>WhatsApp: +54 9 381 657-3301</span>
              </a>

              <a
                href="tel:+5493816573301"
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
                <span>Teléfono: +54 381 657-3301</span>
              </a>

              <a
                href="mailto:fotocopias2h@gmail.com"
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                <span>Mail: fotocopias2h@gmail.com</span>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Lamadrid+511+San+Miguel+de+Tucuman"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 transition hover:text-white"
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pink-400" />
                <span>Dirección: Lamadrid 511 — San Miguel de Tucumán</span>
              </a>

              <div className="flex items-start gap-3 text-slate-300">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <div>
                  <p>Horario de atención:</p>
                  <p>Lunes a viernes de 9:00 a 13:00 y de 17:00 a 21:00</p>
                  <p>Sábados con cita previa</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <FooterColumn title="Servicios">
            <FooterTextLink href="#productos">Impresión comercial</FooterTextLink>
            <FooterTextLink href="#productos">Cartelería</FooterTextLink>
            <FooterTextLink href="#categorias">Merchandising</FooterTextLink>
            <FooterTextLink href="#categorias">Productos personalizados</FooterTextLink>
          </FooterColumn>

          <FooterColumn title="Canales">
            <FooterTextLink
              source="footer_whatsapp"
              href="https://wa.me/3816573301"
              external
            >
              Consultar por WhatsApp
            </FooterTextLink>

            <FooterTextLink href="tel:+5493816573301">Llamar ahora</FooterTextLink>

            <FooterTextLink href="mailto:fotocopias2h@gmail.com">
              Enviar email
            </FooterTextLink>

            <FooterTextLink
              href="https://www.google.com/maps/search/?api=1&query=Lamadrid+500+San+Miguel+de+Tucuman"
              external
            >
              Ver ubicación
            </FooterTextLink>
          </FooterColumn>

          <FooterColumn title="Información">
            <p>Atención personalizada</p>
            <p>Presupuestos por WhatsApp</p>
            <p>Pedidos a medida</p>
            <p>Empresas y emprendedores</p>
          </FooterColumn>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/80">
              Seguinos
            </h3>

            <p className="text-sm leading-6 text-slate-300">
              También podés encontrarnos en redes para ver trabajos, novedades y
              contenido de la marca.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/2h.impresiones/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-white/20 hover:bg-white/10"
              >
                <img
                  src="/social/instagram.svg"
                  alt=""
                  className="h-5 w-5 object-contain"
                />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61588361639551"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-white/20 hover:bg-white/10"
              >
                <img
                  src="/social/facebook.svg"
                  alt=""
                  className="h-5 w-5 object-contain"
                />
              </a>

              <a
                href="https://www.tiktok.com/@2himpresiones"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-white/20 hover:bg-white/10"
              >
                <img
                  src="/social/tiktok.svg"
                  alt=""
                  className="h-5 w-5 object-contain"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
          <iframe
            title="Ubicación 2H Impresiones"
            src="https://www.google.com/maps?q=Lamadrid%20511%20San%20Miguel%20de%20Tucuman&z=16&output=embed"
            className="h-[320px] w-full border-0 sm:h-[380px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-8 flex gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-center">
          <p>© 2026 2H Impresiones. Todos los derechos reservados.</p>
          
        </div>
      </div>
    </footer>
  )
}