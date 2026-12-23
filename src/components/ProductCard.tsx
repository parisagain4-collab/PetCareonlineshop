import { Eye, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Product } from '../data/products'
import { formatUsd } from '../lib/money'
import { useStore } from '../context/StoreContext'
import { Stars } from './Stars'

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, openQuickView } = useStore()
  const defaultVariant = product.variants?.options[0] ?? 'Default'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-square overflow-hidden bg-sand">
        <Link to={`/product/${product.slug}`} className="block h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="absolute right-3 top-3 flex max-w-[70%] flex-wrap justify-end gap-1.5">
          {product.badges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className="rounded-full bg-forest px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-cream"
            >
              {badge}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-forest shadow-md opacity-100 transition md:opacity-0 md:group-hover:opacity-100"
        >
          <Eye size={14} />
          Quick view
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">{product.brand}</p>
        <Link to={`/product/${product.slug}`} className="font-display text-lg leading-snug text-ink hover:text-forest">
          {product.name}
        </Link>
        <Stars rating={product.rating} count={product.reviewCount} />
        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <div>
            <p className="text-lg font-semibold text-forest">{formatUsd(product.price)}</p>
            {product.compareAt ? (
              <p className="text-sm text-muted line-through">{formatUsd(product.compareAt)}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, defaultVariant)}
            className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3 py-2 text-sm font-semibold text-white transition hover:bg-forest"
          >
            <ShoppingBag size={15} />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  )
}
