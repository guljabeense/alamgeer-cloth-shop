import { Link } from 'react-router-dom'
import { Eye, ShoppingBag } from 'lucide-react'
import { categoryLabel, formatPKR, genderLabel, unsplash } from '../data/products'
import { useCart } from '../context/useCart'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const hoverImage = product.gallery?.[0]
  const href = `/products/${product.id}`

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-beige">
        <Link to={href} aria-label={`View ${product.name}`} className="absolute inset-0">
          <img
            src={unsplash(product.image, 600)}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${hoverImage ? 'group-hover:opacity-0' : ''}`}
          />
          {hoverImage && (
            <img
              src={unsplash(hoverImage, 600)}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          )}
        </Link>
        {product.isNew && (
          <span className="pointer-events-none absolute top-3 left-3 bg-ink px-2.5 py-1 text-[0.6rem] font-medium tracking-[0.2em] text-gold-light uppercase">New</span>
        )}
        {/* Desktop: actions slide up on hover */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-4 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:flex">
          <Link to={href} className="btn flex-1 bg-white/95 px-3 py-3 text-ink backdrop-blur hover:bg-ink hover:text-white">
            <Eye className="h-4 w-4" /> Details
          </Link>
          <button type="button" onClick={() => addItem(product)} className="btn flex-1 bg-gold px-3 py-3 text-white hover:bg-gold-dark">
            <ShoppingBag className="h-4 w-4" /> Add
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.62rem] tracking-[0.25em] text-taupe uppercase">
          {genderLabel(product.gender)} · {categoryLabel(product.category)}
        </p>
        <h3 className="mt-1.5 font-display text-lg leading-snug font-semibold sm:text-xl">
          <Link to={href} className="transition-colors hover:text-gold">{product.name}</Link>
        </h3>
        <p className="mt-1 text-[0.95rem] font-medium text-gold-dark">{formatPKR(product.price)}</p>

        {/* Mobile & tablet: always-visible buttons */}
        <div className="mt-auto grid grid-cols-1 gap-2 pt-4 sm:grid-cols-2 lg:hidden">
          <Link to={href} className="btn border border-ink px-2 py-2.5 text-[0.62rem] tracking-[0.12em] whitespace-nowrap text-ink hover:bg-ink hover:text-white">
            View Details
          </Link>
          <button type="button" onClick={() => addItem(product)} className="btn bg-ink px-2 py-2.5 text-[0.62rem] tracking-[0.12em] whitespace-nowrap text-white hover:bg-gold">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
