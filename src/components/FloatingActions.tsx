import { Phone } from 'lucide-react'
import { useContactActions } from './contactContext'

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path
        d="M9.6 8.9c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.4c-.1.1-.2.3-.1.5.3.6.8 1.2 1.4 1.7.5.4 1.1.8 1.7 1 .2.1.4 0 .5-.1l.5-.5c.2-.2.4-.2.6-.1l1.3.6c.2.1.3.3.3.5 0 .6-.4 1.3-1.1 1.6-.6.3-1.5.2-2.6-.2-1.5-.6-3.1-1.9-4.1-3.4-.7-1-1.1-2-1-2.8.1-.5.3-.9.6-1.3z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

/**
 * Glowing floating WhatsApp (#25D366) + Call Now (#DC2626) pills matching the user's screenshot.
 */
export function FloatingActions() {
  const { handleCallClick, handleWhatsAppClick } = useContactActions()

  return (
    <div
      className="no-print fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
      aria-label="Quick contact options"
    >
      <button
        type="button"
        onClick={() => handleWhatsAppClick()}
        aria-label="Chat on WhatsApp"
        className="float-glow-whatsapp inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 sm:px-5 sm:py-3 text-white transition-transform duration-200 hover:bg-[#20bd5a] hover:scale-105 active:scale-95 cursor-pointer"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="text-sm font-bold tracking-wide whitespace-nowrap">WhatsApp</span>
      </button>

      <button
        type="button"
        onClick={() => handleCallClick()}
        aria-label="Call Now"
        className="float-glow-call inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E10600] px-4 py-3 sm:px-5 sm:py-3 text-white transition-transform duration-200 hover:bg-[#c20500] hover:scale-105 active:scale-95 cursor-pointer"
      >
        <Phone className="h-4.5 w-4.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
        <span className="text-sm font-bold tracking-wide whitespace-nowrap">Call Now</span>
      </button>
    </div>
  )
}
