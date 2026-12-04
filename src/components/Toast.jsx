import { CheckCircle2, X } from 'lucide-react'
import { useCart } from '../context/useCart'

export default function Toast() {
  const { toast, dismissToast, openCart } = useCart()
  const isCartAdd = toast?.message.endsWith('added to cart')
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4 sm:justify-end sm:px-6" role="status" aria-live="polite">
      {toast && (
        <div key={toast.key} className="pointer-events-auto flex w-full max-w-sm animate-fade-up items-center gap-3 border-l-2 border-gold bg-ink px-4 py-3.5 text-white shadow-2xl">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-light" />
          <p className="flex-1 text-sm leading-snug">{toast.message}</p>
          {isCartAdd && (
            <button type="button" onClick={() => { openCart(); dismissToast() }} className="cursor-pointer text-xs font-medium tracking-wider text-gold-light uppercase hover:text-white">
              View
            </button>
          )}
          <button type="button" onClick={dismissToast} className="cursor-pointer text-sand hover:text-white" aria-label="Dismiss">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
