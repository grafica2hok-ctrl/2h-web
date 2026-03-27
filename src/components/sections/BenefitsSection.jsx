import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Clock3,
  MessagesSquare,
  BriefcaseBusiness,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { benefits } from '../../data/benefits'

const icons = [MessagesSquare, BadgeCheck, Clock3, BriefcaseBusiness]

const iconStyles = [
  'bg-emerald-50 text-emerald-700',
  'bg-sky-50 text-sky-700',
  'bg-orange-50 text-orange-700',
  'bg-violet-50 text-violet-700',
]

export default function BenefitsSection() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="Por qué elegirnos"
            title="Razones concretas para trabajar con 2H"
            description="No alcanza con imprimir bien. También importa resolver cada trabajo con atención, claridad y presentación profesional."
          />
        </motion.div>

        <div className="mt-8 grid gap-3.5 sm:mt-10 sm:gap-4 lg:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = icons[index]

            return (
              <motion.article
                key={benefit.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-[28px] sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`inline-flex rounded-2xl p-3 ${iconStyles[index]}`}
                  >
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                      {benefit.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-6 text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}