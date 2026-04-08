import { motion } from 'framer-motion'

const brands = [
  {
    name: 'Samsung',
    logo: '/brands/samsung.png',
    alt: 'Logo de Samsung',
  },
  {
    name: 'Pago Fácil',
    logo: '/brands/pagofacil.svg',
    alt: 'Logo de Pago Fácil',
  },
  {
    name: 'Burger King',
    logo: '/brands/burgerking.svg',
    alt: 'Logo de Burger King',
  },
  {
    name: 'RapiPago',
    logo: '/brands/rapipago.svg',
    alt: 'Logo de RapiPago',
  },
]

export default function TrustSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-14 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/40 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="space-y-8"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
              Confianza
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              Marcas que ya confiaron en 2H Impresiones
            </h2>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-900 sm:px-6 sm:py-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {brands.map((brand) => (
                <div
                  key={brand.name}
                  className="flex min-h-[86px] items-center justify-center rounded-[22px] border border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/70"
                >
                  <img
                    src={brand.logo}
                    alt={brand.alt}
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
