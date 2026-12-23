import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS, type CategoryId, type PetType } from '../data/products'
import { ProductCard } from '../components/ProductCard'

const CATEGORY_OPTIONS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All categories' },
  { id: 'feeding', label: 'Feeding & Bowls' },
  { id: 'carriers', label: 'Carriers & Travel' },
  { id: 'toys', label: 'Toys' },
  { id: 'litter', label: 'Litter & Hygiene' },
  { id: 'apparel', label: 'Apparel' },
  { id: 'treats', label: 'Treats' },
]

export function ShopPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const pet = (params.get('pet') as PetType | null) ?? ''
  const category = (params.get('category') as CategoryId | null) ?? ''
  const sort = params.get('sort') ?? 'featured'
  const dealsOnly = params.get('deals') === '1'

  const products = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = PRODUCTS.filter((product) => {
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q)
      const matchesPet = !pet || product.petTypes.includes(pet)
      const matchesCategory = !category || product.categories.includes(category)
      const matchesDeal = !dealsOnly || Boolean(product.deal)
      return matchesQuery && matchesPet && matchesCategory && matchesDeal
    })

    list = [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'name') return a.name.localeCompare(b.name)
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    })
    return list
  }, [query, pet, category, sort, dealsOnly])

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params)
    Object.entries(next).forEach(([key, value]) => {
      if (!value) merged.delete(key)
      else merged.set(key, value)
    })
    setParams(merged)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-leaf">Shop</p>
      <h1 className="font-display text-4xl">Find the right fit</h1>
      <p className="mt-2 text-muted">{products.length} products match your filters.</p>

      <div className="mt-6 grid gap-3 rounded-3xl bg-white p-4 md:grid-cols-4">
        <input
          value={query}
          onChange={(event) => update({ q: event.target.value })}
          placeholder="Search products"
          className="rounded-2xl border border-sand px-3 py-2"
        />
        <select
          value={pet}
          onChange={(event) => update({ pet: event.target.value })}
          className="rounded-2xl border border-sand px-3 py-2"
        >
          <option value="">Dogs & cats</option>
          <option value="dogs">Dogs</option>
          <option value="cats">Cats</option>
        </select>
        <select
          value={category}
          onChange={(event) => update({ category: event.target.value })}
          className="rounded-2xl border border-sand px-3 py-2"
        >
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option.id} value={option.id === 'all' ? '' : option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => update({ sort: event.target.value })}
          className="rounded-2xl border border-sand px-3 py-2"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="name">Name</option>
        </select>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {['dogs', 'cats'].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => update({ pet: pet === value ? '' : value })}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
              pet === value ? 'bg-forest text-cream' : 'bg-white'
            }`}
          >
            {value === 'dogs' ? 'Dogs' : 'Cats'}
          </button>
        ))}
        {CATEGORY_OPTIONS.filter((option) => option.id !== 'all').map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => update({ category: category === option.id ? '' : option.id })}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
              category === option.id ? 'bg-forest text-cream' : 'bg-white'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {products.length === 0 ? (
        <p className="mt-10 rounded-3xl bg-white p-8 text-muted">No products match those filters. Try clearing search or category.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
