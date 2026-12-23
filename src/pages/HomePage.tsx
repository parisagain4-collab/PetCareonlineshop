import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Truck, Undo2 } from 'lucide-react'
import { BUNDLES, CATEGORIES, PRODUCTS } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { formatUsd } from '../lib/money'
import { productImage } from '../lib/assets'

const BRANDS = ['UPAW', 'Mani Hub', 'Piaresta', 'ZORRO', 'Wellix', 'BarkRope', 'Smart Core', 'Hearth & Whisker']

export function HomePage() {
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 8)
  const deals = PRODUCTS.filter((product) => product.deal).slice(0, 4)

  return (
    <div>
      <section className="relative overflow-hidden bg-forest text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-16">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Holiday shop is open</p>
            <h1 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">
              A little more comfort for every paw.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-cream/85">
              Shop real photos of the gear we stock: raised bowls, travel carriers, interactive toys, litter care, treats, and festive knits.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/shop" className="rounded-full bg-coral px-5 py-3 font-semibold text-white">
                Shop all products
              </Link>
              <Link to="/deals" className="rounded-full border border-cream/40 px-5 py-3 font-semibold">
                See deals & bundles
              </Link>
            </div>
          </motion.div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src={productImage('05-gravity-water-dispenser-cat-ear-1.jpg')}
              alt="Cat-ear gravity feeding station"
              className="floaty h-48 w-full rounded-3xl object-cover sm:h-64"
            />
            <img
              src={productImage('27-holiday-reindeer-sweater-dog.jpg')}
              alt="Dog in a holiday sweater"
              className="mt-8 h-48 w-full rounded-3xl object-cover sm:h-64"
            />
            <img
              src={productImage('01-upaw-cat-carrier-backpack-white.jpg')}
              alt="White cat carrier backpack"
              className="h-40 w-full rounded-3xl object-cover"
            />
            <img
              src={productImage('11-smart-core-remote-dog-ball-3.jpg')}
              alt="Smart interactive dog ball"
              className="h-40 w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-sand bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:grid-cols-3">
          {[
            { icon: Truck, title: 'Free shipping $50+', text: 'Standard delivery $5.99 under the threshold' },
            { icon: Undo2, title: '30-day easy returns', text: 'Unused items can come back in original condition' },
            { icon: ShieldCheck, title: 'Secure order inquiry', text: 'We confirm stock and payment by email' },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <item.icon className="mt-0.5 text-leaf" />
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden border-b border-sand bg-sand/60 py-3">
        <div className="marquee-track gap-10 px-4 text-sm font-semibold uppercase tracking-[0.18em] text-forest">
          {[...BRANDS, ...BRANDS].map((brand, index) => (
            <span key={`${brand}-${index}`}>{brand}</span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-leaf">Shop by need</p>
            <h2 className="font-display text-3xl">Categories pets actually use</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-1 font-semibold text-forest sm:inline-flex">
            Browse all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={
                category.id === 'dogs' || category.id === 'cats'
                  ? `/shop?pet=${category.id}`
                  : `/shop?category=${category.id}`
              }
              className="group overflow-hidden rounded-3xl bg-white shadow-sm"
            >
              <img src={category.image} alt="" className="h-36 w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-4">
                <p className="font-display text-xl">{category.label}</p>
                <p className="text-sm text-muted">{category.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">This week</p>
              <h2 className="font-display text-3xl">Deals worth adding</h2>
            </div>
            <Link to="/deals" className="font-semibold text-forest">
              All deals
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {deals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="font-display text-3xl">Bundles that travel well</h2>
        <p className="mt-2 max-w-2xl text-muted">Save when you kit out mealtime, travel, play, or the holiday wardrobe in one go.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {BUNDLES.map((bundle) => (
            <Link key={bundle.id} to="/deals" className="overflow-hidden rounded-3xl bg-white shadow-sm md:flex">
              <img src={bundle.image} alt="" className="h-48 w-full object-cover md:h-auto md:w-48" />
              <div className="p-5">
                <p className="font-display text-2xl">{bundle.name}</p>
                <p className="mt-1 text-muted">{bundle.blurb}</p>
                <p className="mt-3 font-semibold text-forest">
                  {formatUsd(bundle.price)}{' '}
                  <span className="text-sm font-normal text-muted line-through">{formatUsd(bundle.compareAt)}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sand/50 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl">Bestsellers</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
