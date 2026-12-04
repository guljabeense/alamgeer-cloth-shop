import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, GENDERS, categoryLabel, genderLabel, products } from '../data/products'

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'name', label: 'Name: A to Z' },
]

export default function Products() {
  const [params, setParams] = useSearchParams()
  const gender = params.get('gender') || 'all'
  const category = params.get('category') || 'all'
  const sort = params.get('sort') || 'featured'
  const query = params.get('q') || ''
  const onlyNew = params.get('new') === '1'

  // Update one URL parameter, removing it when it's back to its default.
  const setParam = (key, value, fallback = 'all') => {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = products.filter(
      (p) =>
        (gender === 'all' || p.gender === gender) &&
        (category === 'all' || p.category === category) &&
        (!onlyNew || p.isNew) &&
        (!q || [p.name, p.description, categoryLabel(p.category), genderLabel(p.gender), ...p.colors].join(' ').toLowerCase().includes(q)),
    )
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [gender, category, sort, query, onlyNew])

  const hasFilters = gender !== 'all' || category !== 'all' || query || onlyNew

  const heading = onlyNew
    ? 'New Arrivals'
    : gender !== 'all'
      ? `${genderLabel(gender)}'s Collection`
      : category !== 'all'
        ? categoryLabel(category)
        : 'Our Collection'

  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title={heading}
        subtitle="Browse quality clothing for men and women, from traditional wear to winter essentials."
        crumbs={[{ label: 'Products', to: heading === 'Our Collection' ? undefined : '/products' }, ...(heading !== 'Our Collection' ? [{ label: heading }] : [])]}
      />

      <section className="container-x py-12 sm:py-16">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-sand pb-6 md:flex-row md:items-center md:justify-between">
          <label className="relative block w-full md:max-w-sm">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-taupe" />
            <input
              type="search"
              value={query}
              onChange={(e) => setParam('q', e.target.value, '')}
              placeholder="Search shalwar kameez, shawls, jackets…"
              className="input pr-10 pl-11"
            />
            {query && (
              <button type="button" onClick={() => setParam('q', '', '')} className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center text-taupe hover:text-ink" aria-label="Clear search">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="flex items-center gap-2 text-xs tracking-widest whitespace-nowrap text-taupe uppercase">
              <SlidersHorizontal className="h-4 w-4" /> Sort
            </label>
            <select id="sort" value={sort} onChange={(e) => setParam('sort', e.target.value, 'featured')} className="input w-full cursor-pointer py-2.5 md:w-56">
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 space-y-4">
          <FilterRow label="Shop for">
            <Chip on={gender === 'all'} onClick={() => setParam('gender', 'all')}>All</Chip>
            {GENDERS.map((g) => <Chip key={g.id} on={gender === g.id} onClick={() => setParam('gender', g.id)}>{g.label}</Chip>)}
            <Chip on={onlyNew} onClick={() => setParam('new', onlyNew ? '' : '1', '')}>New Arrivals</Chip>
          </FilterRow>
          <FilterRow label="Category">
            <Chip on={category === 'all'} onClick={() => setParam('category', 'all')}>All</Chip>
            {CATEGORIES.map((c) => <Chip key={c.id} on={category === c.id} onClick={() => setParam('category', c.id)}>{c.label}</Chip>)}
          </FilterRow>
        </div>

        <div className="mt-8 flex items-center justify-between text-sm text-taupe">
          <p aria-live="polite">Showing <span className="font-medium text-ink">{results.length}</span> of {products.length} products</p>
          {hasFilters && (
            <button type="button" onClick={() => setParams({}, { replace: true })} className="cursor-pointer text-xs tracking-widest text-ink uppercase underline underline-offset-4 hover:text-gold">
              Clear all
            </button>
          )}
        </div>

        {results.length ? (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-14 xl:grid-cols-4">
            {results.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center border border-dashed border-sand bg-beige/40 px-6 py-20 text-center">
            <Search className="h-10 w-10 text-gold" strokeWidth={1.3} />
            <h2 className="mt-4 font-display text-3xl">No products found</h2>
            <p className="mt-2 max-w-sm text-sm text-taupe">Try a different search or remove some filters to see more of our collection.</p>
            <button type="button" onClick={() => setParams({}, { replace: true })} className="btn-dark mt-6">Clear filters</button>
          </div>
        )}
      </section>
    </>
  )
}

function FilterRow({ label, children }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <p className="w-24 shrink-0 text-[0.68rem] tracking-[0.25em] text-taupe uppercase">{label}</p>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">{children}</div>
    </div>
  )
}

function Chip({ on, onClick, children }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={on ? 'chip-on' : 'chip-off'}>
      {children}
    </button>
  )
}
