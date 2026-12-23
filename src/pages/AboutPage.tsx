import { Link } from 'react-router-dom'
import { ALL_PRODUCT_IMAGE_FILES } from '../data/products'
import { productImage } from '../lib/assets'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl">About Pet Care Online Store</h1>
      <p className="mt-4 leading-relaxed text-muted">
        We built this shop around the products we actually photograph: raised bowls, insulated dishes, travel carriers, interactive toys, litter care, treats, and holiday apparel for dogs and cats.
      </p>
      <h2 className="mt-8 font-display text-2xl">Delivery</h2>
      <p className="mt-2 text-muted">
        Orders of $50 or more ship free in the contiguous US. Smaller orders add $5.99. We dispatch on the next business day after your inquiry is confirmed.
      </p>
      <h2 className="mt-8 font-display text-2xl">How ordering works</h2>
      <p className="mt-2 text-muted">
        Add items to your cart, apply PAWS10 if you like, and send an order inquiry. Our team emails you to confirm stock, shipping, and payment.
      </p>
      <Link to="/shop" className="mt-8 inline-block rounded-full bg-coral px-5 py-3 font-semibold text-white">
        Start shopping
      </Link>
      <h2 className="mt-12 font-display text-2xl">Every product photo in the shop</h2>
      <p className="mt-2 text-muted">All 40 catalog photos are used across product cards and galleries.</p>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5 md:grid-cols-8">
        {ALL_PRODUCT_IMAGE_FILES.map((file) => (
          <img key={file} src={productImage(file)} alt={file} className="aspect-square rounded-xl object-cover" />
        ))}
      </div>
    </div>
  )
}
