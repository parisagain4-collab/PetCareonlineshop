import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { getProductById } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatUsd } from '../lib/money'
import { STORE_EMAIL, mailtoHref, submitStoreForm } from '../lib/email'

export function CheckoutPage() {
  const { cart, subtotal, discount, shipping, total, promoCode, clearCart } = useStore()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: '',
  })

  const lines = useMemo(
    () =>
      cart
        .map((item) => {
          const product = getProductById(item.productId)
          if (!product) return null
          return `${product.name} (${item.variant}) × ${item.quantity} — ${formatUsd(product.price * item.quantity)}`
        })
        .filter(Boolean)
        .join('\n'),
    [cart],
  )

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (cart.length === 0) return
    setStatus('sending')
    try {
      await submitStoreForm({
        _subject: `Order inquiry from ${form.name}`,
        form: 'checkout',
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        notes: form.notes,
        promo: promoCode || 'none',
        items: lines,
        subtotal: formatUsd(subtotal),
        discount: formatUsd(discount),
        shipping: shipping === 0 ? 'Free' : formatUsd(shipping),
        total: formatUsd(total),
      })
      clearCart()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-4xl">Order inquiry sent</h1>
        <p className="mt-3 text-muted">
          Thank you. We received your request and will confirm availability and payment at the email you provided.
        </p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-forest px-5 py-3 font-semibold text-cream">
          Keep shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <h1 className="font-display text-4xl">Checkout / order inquiry</h1>
        <p className="mt-2 text-muted">
          This static storefront sends your order to our team. We confirm stock and payment by email — no card is charged on this page.
        </p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-3xl bg-white p-5">
          <input
            required
            placeholder="Full name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="w-full rounded-2xl border border-sand px-3 py-2"
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            className="w-full rounded-2xl border border-sand px-3 py-2"
          />
          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            className="w-full rounded-2xl border border-sand px-3 py-2"
          />
          <textarea
            required
            placeholder="Shipping address"
            value={form.address}
            onChange={(event) => setForm({ ...form, address: event.target.value })}
            className="min-h-24 w-full rounded-2xl border border-sand px-3 py-2"
          />
          <textarea
            placeholder="Notes for our team"
            value={form.notes}
            onChange={(event) => setForm({ ...form, notes: event.target.value })}
            className="min-h-20 w-full rounded-2xl border border-sand px-3 py-2"
          />
          <button
            type="submit"
            disabled={cart.length === 0 || status === 'sending'}
            className="rounded-full bg-coral px-5 py-3 font-semibold text-white disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending...' : 'Send order inquiry'}
          </button>
          {status === 'error' ? (
            <p className="text-sm">
              Automatic send failed.{' '}
              <a
                className="font-semibold text-forest underline"
                href={mailtoHref(
                  `Order inquiry from ${form.name || 'customer'}`,
                  `${lines}\n\nTotal: ${formatUsd(total)}\n\n${form.address}\n${form.notes}`,
                )}
              >
                Email {STORE_EMAIL}
              </a>
            </p>
          ) : null}
        </form>
      </div>
      <aside className="h-fit rounded-3xl bg-white p-5">
        <h2 className="font-display text-2xl">Order summary</h2>
        {cart.length === 0 ? (
          <p className="mt-3 text-muted">
            Your cart is empty. <Link to="/shop">Browse the shop</Link>
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {cart.map((item) => {
              const product = getProductById(item.productId)
              if (!product) return null
              return (
                <li key={item.key} className="flex justify-between gap-3 text-sm">
                  <span>
                    {product.name} × {item.quantity}
                    <span className="block text-muted">{item.variant}</span>
                  </span>
                  <span>{formatUsd(product.price * item.quantity)}</span>
                </li>
              )
            })}
          </ul>
        )}
        <div className="mt-4 space-y-1 border-t border-sand pt-4 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatUsd(subtotal)}</span>
          </div>
          {discount > 0 ? (
            <div className="flex justify-between text-leaf">
              <span>Discount</span>
              <span>-{formatUsd(discount)}</span>
            </div>
          ) : null}
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{cart.length === 0 ? '—' : shipping === 0 ? 'Free' : formatUsd(shipping)}</span>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>{formatUsd(total)}</span>
          </div>
        </div>
      </aside>
    </div>
  )
}
