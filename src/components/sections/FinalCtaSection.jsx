import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import WhatsAppButton from '../ui/WhatsAppButton'

const finalCtaSlides = [
  {
    id: 1,
    image: '/final-cta/carteleria-instalada.svg',
    alt: 'Cartel luminoso circular instalado para marca de bebidas',
    tag: 'Cartelería iluminada',
    title: 'Carteles que hacen que tu marca destaque desde lejos',
    description:
      'Esta imagen sirve para mostrar impacto visual real, buena presencia de marca y un resultado final pensado para llamar la atención.',
  },
  {
    id: 2,
    image: '/final-cta/proceso-instalacion.svg',
    alt: 'Proceso de armado de cartel luminoso circular sobre mesa de trabajo',
    tag: 'Proceso de producción',
    title: 'También mostramos cómo trabajamos cada pieza',
    description:
      'El proceso suma confianza porque refleja trabajo real, dedicación en la producción y una ejecución más profesional en cada detalle.',
  },
  {
    id: 3,
    image: '/final-cta/detalle-terminacion.svg',
    alt: 'Detalle de terminación de cartel luminoso circular encendido',
    tag: 'Detalle y terminación',
    title: 'Los detalles también construyen una mejor imagen',
    description:
      'Esta toma ayuda a reforzar calidad visual, terminación prolija y el tipo de resultado que eleva la presencia de una marca.',
  },
  {
    id: 4,
    image: '/final-cta/vinilos-aplicados.svg',
    alt: 'Vinilos promocionales aplicados sobre vidriera comercial',
    tag: 'Vinilos aplicados',
    title: 'Vinilos para comunicar ofertas, promos y mensajes clave',
    description:
      'Ideal para mostrar cómo una vidriera o superficie puede transformarse en una herramienta visual útil para vender y comunicar mejor.',
  },
  {
    id: 5,
    image: '/final-cta/stickers-personalizados.svg',
    alt: 'Plancha de stickers personalizados con distintos diseños',
    tag: 'Stickers personalizados',
    title: 'Stickers que suman identidad, branding y presentación',
    description:
      'Esta imagen ayuda a mostrar variedad, personalización y soluciones más chicas que también aportan valor visual a una marca.',
  },
]

export default function FinalCtaSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const currentSlide = finalCtaSlides[currentIndex]

  const goPrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? finalCtaSlides.length - 1 : prev - 1,
    )
  }

  const goNext = () => {
    setCurrentIndex((prev) =>
      prev === finalCtaSlides.length - 1 ? 0 : prev + 1,
    )
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === finalCtaSlides.length - 1 ? 0 : prev + 1,
      )
    }, 4500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-white py-16 transition-colors duration-300 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30 sm:rounded-[34px]"
        >
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950 lg:border-b-0 lg:border-r">
              <div className="relative h-[320px] sm:h-[430px] lg:h-full lg:min-h-[520px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35, scale: 0.98 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0"
                  >
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-4 sm:p-6">
                      <div className="max-w-md rounded-[22px] border border-white/10 bg-white/10 p-3.5 backdrop-blur-md sm:rounded-[24px] sm:p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300 sm:text-xs">
                          {currentSlide.tag}
                        </p>

                        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {currentSlide.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">
                          {currentSlide.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-4 right-4 flex items-center gap-2.5 sm:bottom-6 sm:right-6 sm:gap-3">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Imagen anterior"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Imagen siguiente"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 sm:h-11 sm:w-11"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md sm:left-6 sm:top-6 sm:text-xs">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(finalCtaSlides.length).padStart(2, '0')}
                </div>
              </div>
            </div>

            <div className="flex items-center bg-slate-50 px-5 py-6 dark:bg-slate-900 sm:px-8 lg:px-10 lg:py-10">
              <div className="w-full">
                <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300 sm:px-4 sm:py-2 sm:text-xs">
                  Atención y presupuesto por WhatsApp
                </span>

                <h2 className="mt-4 text-[28px] font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-slate-100 sm:mt-5 sm:text-4xl">
                  Contanos qué necesitás y te ayudamos a cotizar la opción más conveniente.
                </h2>

                <p className="mt-3.5 text-[15px] leading-6 text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-base sm:leading-7">
                  Te asesoramos por WhatsApp para ayudarte a elegir el producto,
                  material y terminación más conveniente según tu idea, cantidad
                  y presupuesto.
                </p>

                <div className="mt-6 rounded-[26px] border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 sm:mt-8 sm:rounded-[28px] sm:p-6">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Mensaje para WhatsApp
                  </p>

                  <div className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300 sm:mt-4">
                    Hola, quiero contarles qué necesito y recibir asesoramiento
                    para cotizar la opción más conveniente.
                  </div>

                  <WhatsAppButton
                    source="final_cta_whatsapp"
                    message="Hola, quiero contarles qué necesito y recibir asesoramiento para cotizar la opción más conveniente."
                    className="mt-4 w-full sm:mt-5"
                  >
                    Pedir presupuesto por WhatsApp
                  </WhatsAppButton>

                  <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    Centralizamos la atención por WhatsApp para responder con
                    más orden, claridad y rapidez en cada consulta.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
