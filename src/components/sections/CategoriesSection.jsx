import { motion } from 'framer-motion'
import { Package, Printer, ShoppingBag, Store } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { categories } from '../../data/categories'

const iconMap = {
  printer: Printer,
  store: Store,
  shopping: ShoppingBag,
  package: Package,
}

export default function CategoriesSection() {
  return (
    <section
      id="categorias"
      className="bg-white py-16 transition-colors duration-300 dark:bg-slate-950 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="Categorías"
            title="Una estructura clara para entender rápido qué hace 2H"
            description="Reunimos nuestras principales categorías de trabajo para que encontrar el producto o servicio que necesitás sea más simple y claro."
            align="center"
          />
        </motion.div>

        <div className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon]

            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-[26px] border border-slate-200 bg-slate-50 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/25 sm:rounded-[28px] sm:p-6"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-emerald-50 p-3 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <Icon size={20} />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
                  {category.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
