import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/useCart'
import { formatPKR, unsplash } from '../data/products'

export default function Cart() {
  const { items, count, subtotal, total, isOpen, closeCart, updateQty, removeItem, clearCart, showToast } = useCart()

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && closeCart()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, closeCart])

  return (
    <div className={`fixed inset-0 z-[60] ${isOpen ? '' : 'pointer-events-none'}`} aria-hidden={!isOpen}>
      <div onClick={closeCart} className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <header className="flex items-center justify-between border-b border-sand px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold">Your Cart</h2>
            <p className="text-xs tracking-wider text-taupe uppercase">{count} item{count === 1 ? '' : 's'}</p>
          </div>
          <button type="button" onClick={closeCart} tabIndex={isOpen ? 0 : -1} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-beige hover:text-gold" aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-beige text-gold">
              <ShoppingBag className="h-9 w-9" strokeWidth={1.3} />
            </span>
            <h3 className="mt-6 font-display text-2xl font-semibold">Your cart is empty</h3>
            <p className="mt-2 text-sm text-taupe">Looks like you haven't added anything yet. Explore our collection and find something you love.</p>
            <Link to="/products" onClick={closeCart} tabIndex={isOpen ? 0 : -1} className="btn-dark mt-8">Start Shopping</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-sand overflow-y-auto px-6">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5">
                  <Link to={`/products/${item.id}`} onClick={closeCart} tabIndex={isOpen ? 0 : -1} className="h-28 w-22 shrink-0 overflow-hidden bg-beige">
                    <img src={unsplash(item.product.image, 200)} alt={item.product.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/products/${item.id}`} onClick={closeCart} tabIndex={isOpen ? 0 : -1} className="font-display text-lg leading-tight font-semibold hover:text-gold">
                        {item.product.name}
                      </Link>
                      <button type="button" onClick={() => removeItem(item.key)} tabIndex={isOpen ? 0 : -1} className="-mt-1 -mr-2 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-taupe transition-colors hover:text-red-700" aria-label={`Remove ${item.product.name}`}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-taupe">Size: {item.size} · Colour: {item.color}</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-sand bg-white">
                        <button type="button" onClick={() => updateQty(item.key, item.qty - 1)} tabIndex={isOpen ? 0 : -1} className="flex h-8 w-8 cursor-pointer items-center justify-center hover:text-gold" aria-label="Decrease quantity">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm" aria-live="polite">{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.key, item.qty + 1)} disabled={item.qty >= 20} tabIndex={isOpen ? 0 : -1} className="flex h-8 w-8 cursor-pointer items-center justify-center hover:text-gold disabled:cursor-not-allowed disabled:opacity-40" aria-label="Increase quantity">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-gold-dark">{formatPKR(item.product.price * item.qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-sand bg-beige/60 px-6 py-6">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-taupe">Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div>
                <div className="flex justify-between border-t border-sand pt-3 font-display text-xl font-semibold"><dt>Total</dt><dd>{formatPKR(total)}</dd></div>
              </dl>
              <button
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => showToast('This is a demo store. Please visit us at NLI Market, Gilgit to purchase.')}
                className="btn-gold mt-5 w-full"
              >
                Proceed to Checkout
              </button>
              <div className="mt-3 flex items-center justify-between text-xs">
                <button type="button" onClick={closeCart} tabIndex={isOpen ? 0 : -1} className="cursor-pointer tracking-wider uppercase underline-offset-4 hover:text-gold hover:underline">Continue Shopping</button>
                <button type="button" onClick={clearCart} tabIndex={isOpen ? 0 : -1} className="cursor-pointer tracking-wider text-taupe uppercase underline-offset-4 hover:text-red-700 hover:underline">Clear Cart</button>
              </div>
              <p className="mt-4 text-center text-[0.7rem] text-taupe">Online checkout is not available yet. This cart is for browsing only.</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
