import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, X } from 'lucide-react'
import { trackPopupLead } from '../../lib/tracking'
import {
  dismissLeadPopup,
  hasLeadBeenSubmitted,
  hasWhatsAppIntent,
  isLeadPopupDismissed,
  saveLeadPhone,
} from '../../lib/leadCapture'

const POPUP_DELAY_MS = 120000

function normalizePhone(value) {
  return value.replace(/[^\d+]/g, '')
}

function isValidPhone(value) {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 8
}

export default function LeadCaptureModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const shouldBlockPopup = useMemo(() => {
    return (
      hasWhatsAppIntent() ||
      isLeadPopupDismissed() ||
      hasLeadBeenSubmitted()
    )
  }, [])

  useEffect(() => {
    if (shouldBlockPopup) return

    const timer = window.setTimeout(() => {
      if (
        !hasWhatsAppIntent() &&
        !isLeadPopupDismissed() &&
        !hasLeadBeenSubmitted()
      ) {
        setIsOpen(true)
      }
    }, POPUP_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [shouldBlockPopup])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const handleClose = () => {
    dismissLeadPopup()
    setIsOpen(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const cleanPhone = normalizePhone(phone)

    if (!isValidPhone(cleanPhone)) {
      setError('Ingresá un número válido para que podamos contactarte.')
      return
    }
    trackPopupLead({
      phone: cleanPhone,
    })
    saveLeadPhone(cleanPhone)
    setError('')
    setSubmitted(true)

    window.setTimeout(() => {
      setIsOpen(false)
    }, 1800)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/65 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.28 }}
            className="relative w-full max-w-md overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cerrar popup"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <X size={18} />
            </button>

            <div className="border-b border-slate-100 bg-slate-50 px-6 py-6 dark:border-slate-800 dark:bg-slate-900 sm:px-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                <img
                  src="/whatsapp-logo.svg"
                  alt=""
                  className="h-[14px] w-[14px] object-contain"
                />
                Contacto rápido
              </div>

              <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                ¿Querés que te contactemos por WhatsApp?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Dejanos tu número y te escribimos para ayudarte con tu consulta
                o presupuesto.
              </p>
            </div>

            <div className="px-6 py-6 sm:px-7">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Tu número
                    </span>

                    <div className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 py-3 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-100 dark:border-slate-700 dark:bg-slate-900 dark:focus-within:ring-emerald-500/15">
                      <Phone size={18} className="text-slate-400 dark:text-slate-500" />
                      <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="done"
                        value={phone}
                        onChange={(event) => {
                          setPhone(event.target.value)
                          if (error) setError('')
                        }}
                        placeholder="+54 9 11 1234 5678"
                        className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                      />
                    </div>
                  </label>

                  {error && (
                    <p className="text-sm font-medium text-rose-600">{error}</p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-2xl bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-600"
                  >
                    Quiero que me escriban
                  </button>

                  <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                    Usaremos tu número solo para responder tu consulta.
                  </p>
                </form>
              ) : (
                <div className="space-y-3 rounded-[24px] border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                  <div className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                    <img
                      src="/whatsapp-logo.svg"
                      alt=""
                      className="h-[16px] w-[16px] object-contain"
                    />
                    <span className="text-sm font-semibold">
                      Contacto guardado
                    </span>
                  </div>

                  <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    ¡Perfecto!
                  </p>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                    Guardamos tu número y este popup ya no volverá a mostrarse.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
