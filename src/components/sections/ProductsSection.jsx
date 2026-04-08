import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import WhatsAppButton from '../ui/WhatsAppButton'

const categories = [
  {
    id: 'carteleria',
    title: 'Cartelería',
    description:
      'Carteles para negocios, frentes comerciales y piezas visuales pensadas para dar más presencia y mejorar cómo se ve tu marca.',
    cta: 'Consultar por cartelería',
    image: '/productos/carteleria.svg',
    href: 'https://wa.me/3816573301?text=Hola,%20quiero%20consultar%20por%20carteler%C3%ADa.',
  },
  {
    id: 'vinilos',
    title: 'Vinilos',
    description:
      'Vinilos decorativos, promocionales y aplicados para vidrieras, espacios comerciales y superficies que necesitan comunicar mejor.',
    cta: 'Consultar por vinilos',
    image: '/productos/vinilos.svg',
    href: 'https://wa.me/3816573301?text=Hola,%20quiero%20consultar%20por%20vinilos.',
  },
  {
    id: 'stickers',
    title: 'Stickers',
    description:
      'Stickers personalizados para packaging, branding, identificación de productos y detalles que ayudan a reforzar tu imagen.',
    cta: 'Consultar por stickers',
    image: '/productos/stickers.svg',
    href: 'https://wa.me/3816573301?text=Hola,%20quiero%20consultar%20por%20stickers.',
  },
]

function CategoryCard({ category }) {
  return (
    <article className="group h-full overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/30 sm:rounded-[28px]">
      <div className="relative overflow-hidden">
        <img
          src={category.image}
          alt={category.title}
          className="h-[300px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[420px]"
        />

        <div className="absolute left-3.5 top-3.5 z-10 sm:left-4 sm:top-4">
          <span className="inline-flex rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur dark:bg-slate-950/85 dark:text-slate-100">
            {category.title}
          </span>
        </div>

        <div className="absolute inset-0 hidden bg-slate-950/78 p-6 opacity-0 transition-all duration-300 group-hover:opacity-100 md:flex md:flex-col md:justify-end">
          <div className="translate-y-5 space-y-4 transition-all duration-300 group-hover:translate-y-0">
            <p className="text-xl font-semibold text-white">{category.title}</p>
            <p className="text-sm leading-6 text-slate-200">
              {category.description}
            </p>

            <a
              href={category.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
            >
              {category.cta}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="space-y-3.5 p-4 md:hidden sm:p-5">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {category.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
            {category.description}
          </p>
        </div>

        <a
          href={category.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300"
        >
          {category.cta}
          <ArrowUpRight size={18} />
        </a>
      </div>
    </article>
  )
}

export default function ProductsSection() {
  return (
    <section
      id="productos"
      className="bg-white py-16 transition-colors duration-300 dark:bg-slate-950 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="Categorías principales"
            title="Soluciones clave para mejorar la imagen visual de tu negocio"
            description="Hoy estamos priorizando tres líneas principales: cartelería, vinilos y stickers. Si necesitás otra pieza o una propuesta más personalizada, también podés consultarnos por WhatsApp."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8 grid grid-cols-1 gap-4 text-white sm:mt-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </motion.div>

        <div className="mt-6 flex flex-col gap-4 rounded-[28px] border border-emerald-100 bg-emerald-50 p-4 dark:border-emerald-500/15 dark:bg-emerald-500/10 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="max-w-2xl">
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">
              ¿Necesitás otra cosa o una propuesta a medida?
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Te ayudamos a elegir la pieza, el material y la terminación más
              conveniente según tu necesidad.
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
