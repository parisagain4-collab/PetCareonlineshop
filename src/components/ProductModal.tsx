import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatUsd } from '../lib/money'
import { Stars } from './Stars'

export function ProductModal() {
  const { quickView, closeQuickView, addToCart } = useStore()
  const [index, setIndex] = useState(0)
  const [variant, setVariant] = useState('Default')
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setIndex(0)
    setQty(1)
    setVariant(quickView?.variants?.options[0] ?? 'Default')
  }, [quickView])

  return (
    <AnimatePresence>
      {quickView ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-forest-deep/55 p-0 md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            onClick={(event) => event.stopPropagation()}
            className="grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-cream shadow-2xl md:grid-cols-2 md:overflow-hidden md:rounded-3xl"
          >
            <div className="relative bg-sand">
              <img
                src={quickView.images[index]}
                alt={quickView.name}
                className="h-72 w-full object-cover md:h-full"
              />
              {quickView.images.length > 1 ? (
                <>
                  <button
                    type="button"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2"
                    onClick={() =>
                      setIndex((current) => (current - 1 + quickView.images.length) % quickView.images.length)
                    }
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2"
                    onClick={() => setIndex((current) => (current + 1) % quickView.images.length)}
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              ) : null}
              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2 px-3">
                {quickView.images.map((image, imageIndex) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setIndex(imageIndex)}
                    className={`h-12 w-12 overflow-hidden rounded-xl border-2 ${
                      imageIndex === index ? 'border-coral' : 'border-white'
                    }`}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4 p-6 md:overflow-y-auto">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">{quickView.brand}</p>
                  <h2 id="quick-view-title" className="font-display text-3xl text-ink">
                    {quickView.name}
                  </h2>
                </div>
                <button type="button" onClick={closeQuickView} className="rounded-full bg-sand p-2" aria-label="Close">
                  <X size={18} />
                </button>
              </div>
              <Stars rating={quickView.rating} count={quickView.reviewCount} />
              <p className="text-muted">{quickView.description}</p>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-forest">{formatUsd(quickView.price)}</span>
                {quickView.compareAt ? (
                  <span className="text-muted line-through">{formatUsd(quickView.compareAt)}</span>
                ) : null}
              </div>
              {quickView.variants ? (
                <div>
                  <p className="mb-2 text-sm font-semibold">{quickView.variants.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {quickView.variants.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setVariant(option)}
                        className={`rounded-full border px-3 py-1.5 text-sm ${
                          variant === option
                            ? 'border-forest bg-forest text-cream'
                            : 'border-sand bg-white text-ink'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold" htmlFor="qv-qty">
                  Qty
                </label>
                <input
                  id="qv-qty"
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))}
                  className="w-20 rounded-xl border border-sand bg-white px-3 py-2"
                />
              </div>
              <div className="sticky bottom-0 mt-auto flex flex-wrap gap-3 bg-cream py-3">
                <button
                  type="button"
                  onClick={() => addToCart(quickView, variant, qty)}
                  className="rounded-full bg-coral px-5 py-3 font-semibold text-white hover:bg-forest"
                >
                  Add to cart
                </button>
                <Link
                  to={`/product/${quickView.slug}`}
                  onClick={closeQuickView}
                  className="rounded-full border border-forest px-5 py-3 font-semibold text-forest"
                >
                  Full details
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
