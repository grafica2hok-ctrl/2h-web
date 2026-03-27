import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck } from 'lucide-react'
import WhatsAppButton from '../ui/WhatsAppButton'

const heroImage =
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80'

export default function HeroSection() {
  return (
    <section id="inicio" className="overflow-hidden bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:grid-rows-[auto_auto_auto] lg:items-stretch lg:gap-x-10 lg:gap-y-6 lg:px-8 lg:pb-20 lg:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-5 sm:space-y-6 lg:col-start-1 lg:row-start-1"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700 sm:px-4 sm:py-2 sm:text-xs">
            <BadgeCheck size={15} />
            Impresión comercial · cartelería · personalizados
          </div>

          <div className="space-y-3.5 sm:space-y-4">
            <h1 className="max-w-2xl text-[36px] font-bold leading-[1.02] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Ayudamos a que tu marca se vea más profesional.
            </h1>

            <p className="max-w-xl text-[15px] leading-6 text-slate-600 sm:text-lg sm:leading-7">
              En 2H Impresiones producimos cartelería, piezas gráficas y
              productos personalizados para negocios, empresas y emprendedores
              que necesitan vender con una imagen más profesional.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative lg:col-start-2 lg:row-span-3 lg:self-stretch"
        >
          <div className="absolute -left-8 top-8 hidden h-32 w-32 rounded-full bg-emerald-100 blur-3xl lg:block" />
          <div className="absolute -bottom-6 right-0 hidden h-28 w-28 rounded-full bg-sky-100 blur-3xl lg:block" />

          <div className="relative h-full overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-2xl shadow-slate-200/70 sm:rounded-[30px]">
            <img
              src={heroImage}
              alt="Productos gráficos e impresión profesional"
              className="h-[320px] w-full object-cover sm:h-[430px] lg:h-full"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-4 sm:p-6">
              <div className="max-w-sm rounded-[22px] border border-white/10 bg-white/10 p-3.5 backdrop-blur-md sm:rounded-[24px] sm:p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300 sm:text-xs">
                  Caso destacado
                </p>
                <p className="mt-2 text-sm leading-6 text-white sm:text-base">
                  Acá vamos a mostrar una imagen real de cliente para reforzar
                  confianza, nivel visual y calidad de trabajo.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="flex flex-col gap-3 lg:col-start-1 lg:row-start-3 lg:max-w-[520px]"
        >
          <WhatsAppButton
            source="hero_cta_principal"
            message="Hola, quiero cotizar un producto y recibir asesoramiento."
          >
            Cotizá por WhatsApp
          </WhatsAppButton>

          <a
            href="#productos"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-all duration-300 hover:bg-slate-100"
          >
            Ver productos
            <ArrowRight size={18} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="grid grid-cols-1 gap-3 lg:col-start-1 lg:row-start-2 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">
              Asesoramiento personalizado
            </p>
            <p className="mt-1.5 text-sm leading-6 text-slate-500">
              Te asesoramos según el uso, el material y la terminación más
              conveniente.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">
              Gran variedad de productos
            </p>
            <p className="mt-1.5 text-sm leading-6 text-slate-500">
              Desde tarjetas y stickers hasta carteles, packaging y
              merchandising.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">
              Atención clara y rápida
            </p>
            <p className="mt-1.5 text-sm leading-6 text-slate-500">
              Hacés tu consulta por WhatsApp y avanzás con una respuesta más
              clara y ordenada.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}