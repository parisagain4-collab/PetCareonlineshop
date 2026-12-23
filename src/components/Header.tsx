import { useMemo, useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatUsd } from '../lib/money'

const NAV = [
  { to: '/shop?pet=dogs', label: 'Dogs' },
  { to: '/shop?pet=cats', label: 'Cats' },
  { to: '/shop?category=feeding', label: 'Feeding & Bowls' },
  { to: '/shop?category=carriers', label: 'Carriers & Travel' },
  { to: '/shop?category=toys', label: 'Toys' },
  { to: '/shop?category=litter', label: 'Litter & Hygiene' },
  { to: '/shop?category=apparel', label: 'Apparel' },
  { to: '/shop?category=treats', label: 'Treats' },
  { to: '/deals', label: 'Deals' },
]

export function Header() {
  const { cartCount, setCartOpen, menuOpen, setMenuOpen, searchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS.slice(0, 5)
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q),
    ).slice(0, 6)
  }, [query])

  function onSearch(event: FormEvent) {
    event.preventDefault()
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
    setSearchOpen(false)
  }

  return (
    <>
      <div className="bg-forest-deep text-center text-xs text-cream sm:text-sm">
        <p className="px-4 py-2">
          Free shipping on orders $50+ · Next-business-day dispatch · Use code <strong>PAWS10</strong> for 10% off
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-sand bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            className="rounded-full bg-sand p-2 lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest text-lg text-cream">🐾</span>
            <span className="leading-tight">
              <span className="block font-display text-lg text-forest">Pet Care</span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-muted">Online Store</span>
            </span>
          </Link>
          <form onSubmit={onSearch} className="ml-auto hidden min-w-0 flex-1 max-w-xl md:block">
            <label className="relative block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search bowls, carriers, toys, treats..."
                className="w-full rounded-full border border-sand bg-white py-2.5 pl-10 pr-4"
              />
            </label>
          </form>
          <button
            type="button"
            className="rounded-full bg-sand p-2 md:hidden"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <Search size={18} />
          </button>
          <Link to="/contact" className="hidden text-sm font-semibold text-forest lg:inline">
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative rounded-full bg-forest p-2.5 text-cream"
            aria-label="Open cart"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-[11px] font-bold">
                {cartCount}
              </span>
            ) : null}
          </button>
        </div>
        <nav className="hidden border-t border-sand lg:block">
          <div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 py-2 text-sm font-medium">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="whitespace-nowrap text-ink/80 transition hover:text-forest"
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-forest-deep/45" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-cream p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-display text-2xl">Shop</p>
              <button type="button" onClick={() => setMenuOpen(false)} className="rounded-full bg-sand p-2" aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-2xl bg-white px-4 py-3 font-medium"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white px-4 py-3 font-medium">
                Contact
              </Link>
              <Link to="/about" onClick={() => setMenuOpen(false)} className="rounded-2xl bg-white px-4 py-3 font-medium">
                About
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {CATEGORIES.slice(0, 4).map((category) => (
                <Link
                  key={category.id}
                  to={category.id === 'dogs' || category.id === 'cats' ? `/shop?pet=${category.id}` : `/shop?category=${category.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="overflow-hidden rounded-2xl"
                >
                  <img src={category.image} alt="" className="h-20 w-full object-cover" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="fixed inset-0 z-50 bg-cream p-4 md:hidden">
          <form onSubmit={onSearch} className="flex gap-2">
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the store"
              className="flex-1 rounded-full border border-sand bg-white px-4 py-3"
            />
            <button type="button" onClick={() => setSearchOpen(false)} className="rounded-full bg-sand p-3" aria-label="Close search">
              <X size={18} />
            </button>
          </form>
          <div className="mt-4 space-y-2">
            {suggestions.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                onClick={() => setSearchOpen(false)}
                className="flex items-center gap-3 rounded-2xl bg-white p-2"
              >
                <img src={product.images[0]} alt="" className="h-14 w-14 rounded-xl object-cover" />
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-forest">{formatUsd(product.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}
