import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ChevronLeft, Minus, Plus, ShoppingBag, MapPin } from 'lucide-react'
import { WhatsAppIcon } from '../components/SocialIcons'
import ProductCard from '../components/ProductCard'
import NotFound from './NotFound'
import { DEFAULT_SIZES, categoryLabel, formatPKR, genderLabel, getProduct, products, unsplash } from '../data/products'
import { useCart } from '../context/useCart'
import { whatsappLink } from '../config/site'

// Rough swatch colours for the colour names used in products.js.
const SWATCH = {
  white: '#f8f6f1', beige: '#d9c7a7', 'sky blue': '#9cc3e0', black: '#151515', olive: '#5d6236', navy: '#1f2b45',
  charcoal: '#3a3a3a', maroon: '#6b1f2a', blue: '#3c64a8', ivory: '#f5efe2', rose: '#d99aa0', cream: '#efe5cf',
  grey: '#8d8d8d', brown: '#6d4b32', 'blue check': '#6e8fbf', yellow: '#e6c54b', mint: '#a9d8c3', peach: '#f0bfa0',
  teal: '#1f6f73', red: '#a3202b', gold: '#c49a45', green: '#4f7a4b', mustard: '#c99a2e', camel: '#b98a58', pink: '#e7a1b4',
}

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProduct(id)
  const { addItem } = useCart()
  const sizes = product?.sizes ?? DEFAULT_SIZES
  const images = product ? [product.image, ...(product.gallery ?? [])] : []

  const [activeImage, setActiveImage] = useState(0)
  const [size, setSize] = useState(null)
  const [color, setColor] = useState(product?.colors[0])
  const [qty, setQty] = useState(1)
  const [sizeError, setSizeError] = useState(false)

  // Reset the selections when moving to another product.
  useEffect(() => {
    setActiveImage(0)
    setSize(product?.sizes?.length === 1 ? product.sizes[0] : null)
    setColor(product?.colors[0])
    setQty(1)
    setSizeError(false)
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!product) return <NotFound title="Product not found" message="This product isn't available. Browse the rest of our collection instead." />

  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.gender === product.gender)).slice(0, 4)

  const handleAdd = () => {
    if (!size) {
      setSizeError(true)
      return
    }
    addItem(product, { size, color, qty })
  }

  return (
    <>
      <div className="container-x pt-6 sm:pt-8">
        <Link to="/products" className="inline-flex items-center gap-1 text-xs tracking-[0.2em] text-taupe uppercase transition-colors hover:text-gold">
          <ChevronLeft className="h-4 w-4" /> Back to products
        </Link>
      </div>

      <section className="container-x grid gap-10 py-8 sm:py-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            {images.map((img, i) => (
              <img
                key={img}
                src={unsplash(img, 1100)}
                alt={i === 0 ? product.name : `${product.name}, view ${i + 1}`}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${i === activeImage ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
            {product.isNew && <span className="absolute top-4 left-4 bg-ink px-3 py-1 text-[0.62rem] tracking-[0.2em] text-gold-light uppercase">New Arrival</span>}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`h-24 w-20 cursor-pointer overflow-hidden border-2 transition-all ${i === activeImage ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={unsplash(img, 200)} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="eyebrow">{genderLabel(product.gender)} · {categoryLabel(product.category)}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-medium sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-2xl font-medium text-gold-dark">{formatPKR(product.price)}</p>
          <p className="mt-6 leading-relaxed text-charcoal/80">{product.description}</p>

          <div className="mt-8 border-t border-sand pt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-medium tracking-[0.2em] uppercase">Size{size && <span className="ml-2 font-normal text-taupe normal-case tracking-normal">— {size}</span>}</h2>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
              {sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  onClick={() => { setSize(s); setSizeError(false) }}
                  className={`h-12 min-w-12 cursor-pointer border px-4 text-sm transition-all ${size === s ? 'border-ink bg-ink text-white' : 'border-sand bg-white hover:border-gold hover:text-gold'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            {sizeError && <p className="mt-2 text-sm text-red-700" role="alert">Please select a size.</p>}
          </div>

          <div className="mt-7">
            <h2 className="text-xs font-medium tracking-[0.2em] uppercase">Colour <span className="ml-2 font-normal text-taupe normal-case tracking-normal">— {color}</span></h2>
            <div className="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-label="Colour">
              {product.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={color === c}
                  aria-label={c}
                  title={c}
                  onClick={() => setColor(c)}
                  className={`relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full ring-offset-2 ring-offset-ivory transition-all ${color === c ? 'ring-2 ring-gold' : 'ring-1 ring-sand hover:ring-gold'}`}
                  style={{ backgroundColor: SWATCH[c.toLowerCase()] ?? '#ccc' }}
                >
                  {color === c && <Check className={`h-4 w-4 ${['white', 'ivory', 'cream', 'beige', 'mint', 'peach', 'yellow'].includes(c.toLowerCase()) ? 'text-ink' : 'text-white'}`} />}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="flex h-14 items-center justify-between border border-sand bg-white sm:w-36">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} className="flex h-full w-12 cursor-pointer items-center justify-center hover:text-gold disabled:cursor-not-allowed disabled:opacity-40" aria-label="Decrease quantity">
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-center font-medium" aria-live="polite" aria-label={`Quantity ${qty}`}>{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} disabled={qty >= 20} className="flex h-full w-12 cursor-pointer items-center justify-center hover:text-gold disabled:cursor-not-allowed disabled:opacity-40" aria-label="Increase quantity">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button type="button" onClick={handleAdd} className="btn-dark h-14 flex-1">
              <ShoppingBag className="h-4 w-4" /> Add to Cart · {formatPKR(product.price * qty)}
            </button>
          </div>

          <a
            href={whatsappLink(`Hello Alamgeer Cloth Shop, I'm interested in "${product.name}" (${formatPKR(product.price)}). Is it available?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-3 w-full border border-[#1f7a4d] text-[#1f7a4d] hover:bg-[#1f7a4d] hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" /> Ask about this on WhatsApp
          </a>

          <div className="mt-8 flex items-start gap-3 bg-beige/70 p-5 text-sm text-taupe">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <p>Available to see and try at <span className="text-ink">Alamgeer Cloth Shop, NLI Market, Gilgit</span>.</p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-sand bg-beige/40 py-16 sm:py-20">
          <div className="container-x">
            <h2 className="font-display text-3xl font-medium sm:text-4xl">You May Also Like</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
