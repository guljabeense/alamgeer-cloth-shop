import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getProduct } from '../data/products'
import { CartContext } from './useCart'

const STORAGE_KEY = 'alamgeer-cart-v1'

const itemKey = (id, size, color) => `${id}__${size}__${color}`

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    // Drop anything that no longer exists in the catalogue.
    return Array.isArray(raw) ? raw.filter((i) => getProduct(i.id) && i.qty > 0) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [isOpen, setIsOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current)
    setToast({ message, key: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 2800)
  }, [])

  const addItem = useCallback(
    (product, { size, color, qty = 1 } = {}) => {
      // Quick "Add to Cart" from a card uses a sensible default size and colour.
      const chosenSize = size ?? (product.sizes ? product.sizes[0] : 'M')
      const chosenColor = color ?? product.colors[0]
      const key = itemKey(product.id, chosenSize, chosenColor)
      setItems((prev) => {
        const existing = prev.find((i) => i.key === key)
        if (existing) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 20) } : i))
        return [...prev, { key, id: product.id, size: chosenSize, color: chosenColor, qty }]
      })
      showToast(`${product.name} added to cart`)
    },
    [showToast],
  )

  const updateQty = useCallback((key, qty) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 20) } : i)),
    )
  }, [])

  const removeItem = useCallback((key) => setItems((prev) => prev.filter((i) => i.key !== key)), [])
  const clearCart = useCallback(() => setItems([]), [])

  const value = useMemo(() => {
    const detailed = items.map((i) => ({ ...i, product: getProduct(i.id) })).filter((i) => i.product)
    const count = detailed.reduce((n, i) => n + i.qty, 0)
    const subtotal = detailed.reduce((n, i) => n + i.qty * i.product.price, 0)
    return {
      items: detailed,
      count,
      subtotal,
      total: subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      updateQty,
      removeItem,
      clearCart,
      toast,
      dismissToast: () => setToast(null),
      showToast,
    }
  }, [items, isOpen, toast, addItem, updateQty, removeItem, clearCart, showToast])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

