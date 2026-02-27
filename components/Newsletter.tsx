'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit() {
    if (email.trim() !== '') {
      setSubmitted(true)
    }
  }

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-xl mx-auto px-6 text-center">

        <p className="text-yellow-500 text-xs tracking-widest uppercase mb-4">Stay Updated</p>
        <h2 className="text-4xl font-bold mb-4">Get Exclusive Offers</h2>
        <p className="text-gray-400 text-sm mb-8">
          Join 50,000+ subscribers for new arrivals, seasonal offers, and design inspiration.
        </p>

        {submitted ? (
          <p className="text-yellow-400 text-xl font-semibold">
            Thank you for subscribing! ✦
          </p>
        ) : (
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-gray-800 text-white placeholder-gray-500 px-4 py-3 text-sm border border-gray-700 focus:border-yellow-500 focus:outline-none"
            />
            <button
              onClick={handleSubmit}
              className="bg-yellow-600 hover:bg-yellow-500 text-white px-6 py-3 text-sm tracking-wide transition-colors"
            >
              Subscribe
            </button>
          </div>
        )}

        <p className="text-gray-600 text-xs mt-4">No spam. Unsubscribe anytime.</p>

      </div>
    </section>
  )
}
