import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { getProductById } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatUsd, FREE_SHIPPING_THRESHOLD } from '../lib/money'

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    shipping,
    total,
    promoCode,
    applyPromo,
    freeShippingRemaining,
  } = useStore()
  const [code, setCode] = useState(promoCode)
  const [promoMessage, setPromoMessage] = useState('')
  const progress = Math.min(100, ((FREE_SHIPPING_THRESHOLD - freeShippingRemaining) / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <AnimatePresence>
      {cartOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Close cart"
            className="fixed inset-0 z-50 bg-forest-deep/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          >
            <div className="flex items-center justify-between border-b border-sand px-5 py-4">
              <h2 className="font-display text-2xl">Your cart</h2>
              <button type="button" onClick={() => setCartOpen(false)} className="rounded-full bg-sand p-2" aria-label="Close cart panel">
                <X size={18} />
              </button>
            </div>
            <div className="border-b border-sand px-5 py-4">
              <p className="text-sm text-muted">
                {freeShippingRemaining > 0
                  ? `${formatUsd(freeShippingRemaining)} away from free shipping`
                  : 'You unlocked free shipping'}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand">
                <div className="h-full rounded-full bg-leaf transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <p className="text-muted">Your cart is empty. Browse the shop to add a favorite.</p>
              ) : (
                cart.map((item) => {
                  const product = getProductById(item.productId)
                  if (!product) return null
                  return (
                    <div key={item.key} className="flex gap-3 rounded-2xl bg-white p-3">
                      <img src={product.images[0]} alt="" className="h-20 w-20 rounded-xl object-cover" />
                      <div className="flex-1">
                        <p className="font-semibold leading-snug">{product.name}</p>
                        <p className="text-sm text-muted">{item.variant}</p>
                        <p className="text-sm font-semibold text-forest">{formatUsd(product.price)}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            className="rounded-full bg-sand p-1"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center text-sm">{item.quantity}</span>
                          <button
                            type="button"
                            className="rounded-full bg-sand p-1"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                          <button
                            type="button"
                            className="ml-auto text-coral"
                            onClick={() => removeFromCart(item.key)}
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
            <div className="space-y-3 border-t border-sand px-5 py-4">
              <form
                className="flex gap-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  const ok = applyPromo(code)
                  setPromoMessage(ok ? (code.trim() ? 'Promo applied.' : 'Promo cleared.') : 'That code is not valid.')
                }}
              >
                <input
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                  placeholder="Promo code"
                  className="flex-1 rounded-xl border border-sand bg-white px-3 py-2"
                />
                <button type="submit" className="rounded-xl bg-forest px-3 py-2 text-sm font-semibold text-cream">
                  Apply
                </button>
              </form>
              {promoMessage ? <p className="text-sm text-muted">{promoMessage}</p> : null}
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatUsd(subtotal)}</span>
                </div>
                {discount > 0 ? (
                  <div className="flex justify-between text-leaf">
                    <span>Discount ({promoCode})</span>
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
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="block rounded-full bg-coral py-3 text-center font-semibold text-white hover:bg-forest"
              >
                Checkout / order inquiry
              </Link>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
