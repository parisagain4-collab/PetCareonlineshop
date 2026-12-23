import { BUNDLES, PRODUCTS, getProductById } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { formatUsd } from '../lib/money'
import { useStore } from '../context/StoreContext'

export function DealsPage() {
  const deals = PRODUCTS.filter((product) => product.deal)
  const { addToCart } = useStore()

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">Save more</p>
      <h1 className="font-display text-4xl">Deals & bundles</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Weekly price drops plus ready-made kits. Add a bundle and we will place each item in your cart.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {BUNDLES.map((bundle) => (
          <article key={bundle.id} className="overflow-hidden rounded-3xl bg-white shadow-sm md:flex">
            <img src={bundle.image} alt="" className="h-52 w-full object-cover md:h-auto md:w-52" />
            <div className="flex flex-1 flex-col p-5">
              <h2 className="font-display text-2xl">{bundle.name}</h2>
              <p className="mt-1 text-muted">{bundle.blurb}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {bundle.productIds.map((id) => {
                  const product = getProductById(id)
                  return product ? <li key={id}>• {product.name}</li> : null
                })}
              </ul>
              <p className="mt-3 font-semibold text-forest">
                {formatUsd(bundle.price)}{' '}
                <span className="text-sm font-normal text-muted line-through">{formatUsd(bundle.compareAt)}</span>
              </p>
              <button
                type="button"
                className="mt-4 self-start rounded-full bg-coral px-4 py-2 font-semibold text-white"
                onClick={() => {
                  bundle.productIds.forEach((id) => {
                    const product = getProductById(id)
                    if (product) addToCart(product, product.variants?.options[0] ?? 'Default')
                  })
                }}
              >
                Add bundle to cart
              </button>
            </div>
          </article>
        ))}
      </div>

      <h2 className="mt-12 font-display text-3xl">On sale now</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {deals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
