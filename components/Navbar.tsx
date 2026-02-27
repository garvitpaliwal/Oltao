'use client'

import { useState } from 'react'

export default function Navbar() {
  
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="text-2xl font-bold tracking-widest" style={{ fontFamily: 'Playfair Display, serif' }}>
          OLTAO
        </div>

        <div className="hidden md:flex gap-8">
          <a href="#" className="text-sm hover:text-yellow-600 transition-colors">Home</a>
          <a href="#" className="text-sm hover:text-yellow-600 transition-colors">Fans</a>
          <a href="#" className="text-sm hover:text-yellow-600 transition-colors">Lighting</a>
          <a href="#" className="text-sm hover:text-yellow-600 transition-colors">Collections</a>
          <a href="#" className="text-sm hover:text-yellow-600 transition-colors">About</a>
          <a href="#" className="text-sm hover:text-yellow-600 transition-colors">Contact</a>
        </div>

        <div className="hidden md:flex gap-4 items-center">
          <button className="text-gray-600 hover:text-yellow-600">🔍</button>
          <button className="text-gray-600 hover:text-yellow-600">🛒</button>
          <button className="text-gray-600 hover:text-yellow-600">👤</button>
        </div>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4">
          <a href="#" className="text-sm">Home</a>
          <a href="#" className="text-sm">Fans</a>
          <a href="#" className="text-sm">Lighting</a>
          <a href="#" className="text-sm">Collections</a>
          <a href="#" className="text-sm">About</a>
          <a href="#" className="text-sm">Contact</a>
        </div>
      )}
    </nav>
  )
}
