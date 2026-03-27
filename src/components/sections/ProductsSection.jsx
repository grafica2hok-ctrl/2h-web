import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import WhatsAppButton from '../ui/WhatsAppButton'
import { products } from '../../data/products'

function ProductCard({ product }) {
  const href = `https://wa.me/3816629047?text=${encodeURIComponent(
    `Hola, quiero consultar por ${product.title}.`,
  )}`

  return (
    <article className="group h-full overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-[28px]">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-[300px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[420px]"
        />

        <div className="absolute left-3.5 top-3.5 z-10 sm:left-4 sm:top-4">
          <span className="inline-flex rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur">
            {product.title}
          </span>
        </div>

        <div className="absolute inset-0 hidden bg-slate-950/72 p-6 opacity-0 transition-all duration-300 group-hover:opacity-100 md:flex md:flex-col md:justify-end">
          <div className="translate-y-5 space-y-4 transition-all duration-300 group-hover:translate-y-0">
            <p className="text-xl font-semibold text-white">{product.title}</p>
            <p className="text-sm leading-6 text-slate-200">
              {product.description}
            </p>

            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
            >
              {product.cta}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="space-y-3.5 p-4 md:hidden sm:p-5">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {product.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {product.description}
          </p>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700"
        >
          {product.cta}
          <ArrowUpRight size={18} />
        </a>
      </div>
    </article>
  )
}

export default function ProductsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    dragFree: false,
    containScroll: 'trimSnaps',
  })

  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const updateButtons = useCallback(() => {
    if (!emblaApi) return
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    updateButtons()
    emblaApi.on('select', updateButtons)
    emblaApi.on('reInit', updateButtons)

    return () => {
      emblaApi.off('select', updateButtons)
      emblaApi.off('reInit', updateButtons)
    }
  }, [emblaApi, updateButtons])

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section id="productos" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <SectionHeading
            eyebrow="Productos destacados"
            title="Una muestra visual de lo que 2H puede hacer para tu marca"
            description="Reunimos algunos productos destacados para mostrarte la variedad, el nivel visual y el tipo de trabajos que podés cotizar."
          />

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-lg shadow-slate-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft size={22} strokeWidth={2.4} />
            </button>

            <button
              type="button"
              onClick={scrollNext}
              disabled={!canScrollNext}
              className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-lg shadow-slate-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight size={22} strokeWidth={2.4} />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8 sm:mt-10"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-4 flex">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="min-w-0 flex-[0_0_86%] pl-4 sm:flex-[0_0_62%] lg:flex-[0_0_33.333%] text-white"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-6 flex flex-col gap-4 rounded-[28px] border border-emerald-100 bg-emerald-50 p-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="max-w-2xl">
            <p className="text-base font-semibold text-slate-900 sm:text-lg">
              ¿Necesitás otro producto o una propuesta a medida?
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Te orientamos según la pieza, la cantidad y la terminación más
              conveniente.
            </p>
          </div>

          <WhatsAppButton
            source="products_bottom_cta"
            message="Hola, quiero consultar por un producto o una propuesta a medida."
            className="sm:min-w-[220px]"
          >
            Cotizar por WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  )
}