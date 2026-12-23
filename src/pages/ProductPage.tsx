import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct, PRODUCTS } from '../data/products'
import { formatUsd } from '../lib/money'
import { useStore } from '../context/StoreContext'
import { Stars } from '../components/Stars'
import { ProductCard } from '../components/ProductCard'

export function ProductPage() {
  const { slug } = useParams()
  const product = slug ? getProduct(slug) : undefined
  const { addToCart } = useStore()
  const [index, setIndex] = useState(0)
  const [variant, setVariant] = useState(product?.variants?.options[0] ?? 'Default')
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setIndex(0)
    setQty(1)
    setVariant(product?.variants?.options[0] ?? 'Default')
  }, [product])

  const related = useMemo(() => {
    if (!product) return []
    return PRODUCTS.filter(
      (item) => item.id !== product.id && item.categories.some((category) => product.categories.includes(category)),
    ).slice(0, 4)
  }, [product])

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-display text-3xl">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block font-semibold text-forest">
          Back to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <img src={product.images[index] ?? product.images[0]} alt={product.name} className="aspect-square w-full rounded-3xl object-cover" />
          <div className="mt-3 flex max-w-full gap-2 overflow-x-auto pb-1">
            {product.images.map((image, imageIndex) => (
              <button
                key={image}
                type="button"
                onClick={() => setIndex(imageIndex)}
                className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 ${
                  imageIndex === index ? 'border-coral' : 'border-transparent'
                }`}
              >
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">{product.brand}</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl">{product.name}</h1>
          <div className="mt-3">
            <Stars rating={product.rating} count={product.reviewCount} />
          </div>
          <p className="mt-4 text-lg text-muted">{product.tagline}</p>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-forest">{formatUsd(product.price)}</span>
            {product.compareAt ? <span className="text-muted line-through">{formatUsd(product.compareAt)}</span> : null}
          </div>
          <p className="mt-4 leading-relaxed">{product.description}</p>
          {product.variants ? (
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold">{product.variants.name}</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setVariant(option)}
                    className={`rounded-full border px-3 py-1.5 text-sm ${
                      variant === option ? 'border-forest bg-forest text-cream' : 'border-sand bg-white'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          <div className="mt-5 flex items-center gap-3">
            <label htmlFor="qty" className="text-sm font-semibold">
              Qty
            </label>
            <input
              id="qty"
              type="number"
              min={1}
              value={qty}
              onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))}
              className="w-20 rounded-xl border border-sand bg-white px-3 py-2"
            />
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, variant, qty)}
            className="mt-6 rounded-full bg-coral px-6 py-3 font-semibold text-white hover:bg-forest"
          >
            Add to cart
          </button>
          <dl className="mt-8 grid gap-3 rounded-3xl bg-white p-5 sm:grid-cols-2">
            {product.specs.map((spec) => (
              <div key={spec.label}>
                <dt className="text-sm text-muted">{spec.label}</dt>
                <dd className="font-medium">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {related.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-display text-3xl">You may also like</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
