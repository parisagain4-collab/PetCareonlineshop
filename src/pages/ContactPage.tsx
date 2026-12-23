import { useState, type FormEvent } from 'react'
import { STORE_EMAIL, mailtoHref, submitStoreForm } from '../lib/email'

export function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', topic: 'Product question', message: '' })

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus('sending')
    try {
      await submitStoreForm({
        _subject: `Contact: ${form.topic}`,
        form: 'contact',
        ...form,
      })
      setStatus('sent')
      setForm({ name: '', email: '', topic: 'Product question', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-4xl">Contact the shop</h1>
        <p className="mt-3 text-muted">
          Questions about sizing, carriers, or an order? Send a note and we will reply from {STORE_EMAIL}.
        </p>
        <p className="mt-4">
          Prefer your own mail app?{' '}
          <a className="font-semibold text-forest underline" href={`mailto:${STORE_EMAIL}`}>
            {STORE_EMAIL}
          </a>
        </p>
      </div>
      <form onSubmit={onSubmit} className="space-y-3 rounded-3xl bg-white p-5">
        <input
          required
          placeholder="Name"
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
        <select
          value={form.topic}
          onChange={(event) => setForm({ ...form, topic: event.target.value })}
          className="w-full rounded-2xl border border-sand px-3 py-2"
        >
          <option>Product question</option>
          <option>Order help</option>
          <option>Returns</option>
          <option>Wholesale</option>
        </select>
        <textarea
          required
          placeholder="How can we help?"
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          className="min-h-32 w-full rounded-2xl border border-sand px-3 py-2"
        />
        <button type="submit" className="rounded-full bg-forest px-5 py-3 font-semibold text-cream">
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
        {status === 'sent' ? <p className="text-sm text-leaf">Message sent. We will get back to you soon.</p> : null}
        {status === 'error' ? (
          <p className="text-sm">
            Automatic send failed.{' '}
            <a className="underline" href={mailtoHref(`Contact: ${form.topic}`, form.message)}>
              Email {STORE_EMAIL}
            </a>
          </p>
        ) : null}
      </form>
    </div>
  )
}
