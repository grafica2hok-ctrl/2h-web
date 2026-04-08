import { markWhatsAppIntent } from '../../lib/leadCapture'
import { trackWhatsAppClick } from '../../lib/tracking'

const DEFAULT_MESSAGE =
  'Hola, quiero consultar por sus productos y pedir un presupuesto.'

export default function WhatsAppButton({
  children = 'Presupuesto rápido',
  className = '',
  variant = 'primary',
  full = false,
  message = DEFAULT_MESSAGE,
  source = 'generic_whatsapp',
  label,
}) {
  const href = `https://wa.me/3816573301?text=${encodeURIComponent(message)}`

  const baseClasses =
    'inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold leading-none transition-all duration-300 sm:min-h-[52px]'

  const variants = {
    primary:
      'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 hover:bg-emerald-600',
    secondary:
      'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800',
    dark:
      'bg-slate-900 text-white shadow-lg shadow-slate-900/15 hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:shadow-slate-100/10 dark:hover:bg-white',
  }

  const handleClick = () => {
    markWhatsAppIntent()
    trackWhatsAppClick({
      source,
      label: label || children,
      message,
    })
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={handleClick}
      className={`${baseClasses} ${variants[variant]} ${full ? 'w-full' : ''} ${className}`}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
        <img
          src="/whatsapp-logo.svg"
          alt=""
          className="block h-[18px] w-[18px] object-contain"
        />
      </span>

      <span className="leading-none">{children}</span>
    </a>
  )
}
