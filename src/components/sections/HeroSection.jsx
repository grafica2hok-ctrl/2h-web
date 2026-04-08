import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, BadgeCheck } from 'lucide-react'
import WhatsAppButton from '../ui/WhatsAppButton'

const heroSlides = [
  {
    src: '/hero/hero-1.png',
    alt: 'Inicio de colocación de cartel gigante Samsung en fachada comercial',
    tag: 'Inicio del montaje',
    description:
      'Comenzamos la instalación de un cartel gigante para Samsung, cuidando cada detalle desde la estructura inicial.',
  },
  {
    src: '/hero/hero-2.png',
    alt: 'Proceso de instalación de cartel gigante Samsung con avance de montaje',
    tag: 'Trabajo en proceso',
    description:
      'Mostramos el avance real del montaje para reflejar capacidad de ejecución, prolijidad y trabajo profesional.',
  },
  {
    src: '/hero/hero-3.png',
    alt: 'Cartel gigante Samsung terminado e instalado correctamente',
    tag: 'Resultado final',
    description:
      'El trabajo terminado refuerza presencia de marca, impacto visual y una instalación pensada para destacar.',
  },
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="inicio"
      className="overflow-hidden bg-slate-50 transition-colors duration-300 dark:bg-slate-950"
    >
      <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:grid-rows-[auto_auto_auto] lg:items-stretch lg:gap-x-10 lg:gap-y-6 lg:px-8 lg:pb-20 lg:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-5 sm:space-y-6 lg:col-start-1 lg:row-start-1"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300 sm:px-4 sm:py-2 sm:text-xs">
            <BadgeCheck size={15} />
            Cartelería · impresión · personalizados
          </div>

          <div className="space-y-3.5 sm:space-y-4">
            <h1 className="max-w-2xl text-[36px] font-bold leading-[1.02] tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-6xl">
              Hacemos que tu negocio se vea más profesional.
            </h1>

            <p className="max-w-xl text-[15px] leading-6 text-slate-600 dark:text-slate-400 sm:text-lg sm:leading-7">
              En 2H Impresiones realizamos cartelería, piezas gráficas y
              productos personalizados para negocios, empresas y emprendedores
              que quieren mostrar una imagen más profesional.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative lg:col-start-2 lg:row-span-3 lg:self-stretch"
        >
          <div className="absolute -left-8 top-8 hidden h-32 w-32 rounded-full bg-emerald-100 blur-3xl dark:bg-emerald-500/15 lg:block" />
          <div className="absolute -bottom-6 right-0 hidden h-28 w-28 rounded-full bg-sky-100 blur-3xl dark:bg-sky-500/10 lg:block" />

          <div className="relative h-full overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-2xl shadow-slate-200/70 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30 sm:rounded-[30px]">
            <div className="relative h-[320px] w-full sm:h-[430px] lg:h-full">
              <AnimatePresence mode="wait">
                <motion.img
                  key={heroSlides[currentSlide].src}
                  src={heroSlides[currentSlide].src}
                  alt={heroSlides[currentSlide].alt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-4 sm:p-6">
              <div className="max-w-sm rounded-[22px] border border-white/10 bg-white/10 p-3.5 backdrop-blur-md sm:rounded-[24px] sm:p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300 sm:text-xs">
                  {heroSlides[currentSlide].tag}
                </p>

                <p className="mt-2 text-sm leading-6 text-white sm:text-base">
                  {heroSlides[currentSlide].description}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'w-7 bg-white'
                        : 'w-2.5 bg-white/45 hover:bg-white/70'
                    }`}
                    aria-label={`Ir al slide ${index + 1}`}
                  />
                ))}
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
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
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
          {[
            {
              title: 'Asesoramiento personalizado',
              text: 'Te asesoramos según el uso, el material y la terminación más conveniente.',
            },
            {
              title: 'Gran variedad de productos',
              text: 'Desde tarjetas y stickers hasta carteles, packaging y merchandising.',
            },
            {
              title: 'Atención clara y rápida',
              text: 'Hacés tu consulta por WhatsApp y avanzás con una respuesta más clara y ordenada.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {item.title}
              </p>
              <p className="mt-1.5 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {item.text}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
