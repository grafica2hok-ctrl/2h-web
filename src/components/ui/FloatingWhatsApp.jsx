import { markWhatsAppIntent } from '../../lib/leadCapture'
import { trackWhatsAppClick } from '../../lib/tracking'

const DEFAULT_MESSAGE =
  'Hola, quiero consultar por sus productos y pedir un presupuesto.'

export default function FloatingWhatsApp() {
  const href = `https://wa.me/3816573301?text=${encodeURIComponent(DEFAULT_MESSAGE)}`

  const handleClick = () => {
    markWhatsAppIntent()
    trackWhatsAppClick({
      source: 'floating_whatsapp',
      label: 'floating_whatsapp',
      message: DEFAULT_MESSAGE,
    })
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={handleClick}
      aria-label="Consultar por WhatsApp"
      className="group fixed bottom-3 right-3 z-50 flex h-13 w-13 items-center justify-center overflow-hidden rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/30 transition-all duration-300 hover:bg-emerald-600 sm:bottom-4 sm:right-4 sm:h-14 sm:w-14 md:hover:w-44"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center">
        <img
          src="/whatsapp-logo.svg"
          alt=""
          className="block h-5 w-5 object-contain"
        />
      </span>

      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold leading-none opacity-0 transition-all duration-300 md:ml-3 md:group-hover:max-w-[120px] md:group-hover:opacity-100">
        Consultanos
      </span>
    </a>
  )
}
