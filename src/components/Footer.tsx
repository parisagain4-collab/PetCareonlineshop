import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { STORE_EMAIL, mailtoHref, submitStoreForm } from '../lib/email'

export function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus('sending')
    try {
      await submitStoreForm({
        _subject: 'Pet Care Online Store newsletter signup',
        form: 'newsletter',
        email,
      })
      setStatus('sent')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer className="mt-16 bg-forest-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl">Pet Care Online Store</p>
          <p className="mt-3 max-w-md text-cream/80">
            Everyday gear for dogs and cats: raised bowls, travel carriers, play toys, litter care, treats, and holiday apparel.
          </p>
          <form onSubmit={onSubmit} className="mt-5 flex max-w-md flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email for restock notes"
              className="flex-1 rounded-full bg-white px-4 py-2.5 text-ink placeholder:text-muted"
            />
            <button type="submit" className="rounded-full bg-coral px-4 py-2.5 font-semibold">
              {status === 'sending' ? 'Sending...' : 'Join'}
            </button>
          </form>
          {status === 'sent' ? <p className="mt-2 text-sm text-cream/80">Thanks — you are on the list.</p> : null}
          {status === 'error' ? (
            <p className="mt-2 text-sm">
              Could not send automatically.{' '}
              <a className="underline" href={mailtoHref('Newsletter signup', `Please add ${email} to the list.`)}>
                Email {STORE_EMAIL}
              </a>
            </p>
          ) : null}
        </div>
        <div>
          <p className="font-semibold">Shop</p>
          <div className="mt-3 flex flex-col gap-2 text-cream/80">
            <Link to="/shop">All products</Link>
            <Link to="/deals">Deals & bundles</Link>
            <Link to="/shop?pet=dogs">Dogs</Link>
            <Link to="/shop?pet=cats">Cats</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold">Help</p>
          <div className="mt-3 flex flex-col gap-2 text-cream/80">
            <Link to="/contact">Contact</Link>
            <Link to="/about">About & delivery</Link>
            <a href={`mailto:${STORE_EMAIL}`}>{STORE_EMAIL}</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-sm text-cream/70">
        © {new Date().getFullYear()} Pet Care Online Store. Prices in USD.
      </div>
    </footer>
  )
}
