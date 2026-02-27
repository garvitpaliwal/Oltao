'use client'

import { useState } from 'react'

const products = [
  { id: 1, name: 'Regalia Gold Fan',      price: '₹22,500', oldPrice: '₹28,000', category: 'fans',     rating: 5, bgColor: '#1a1814' },
  { id: 2, name: 'Nordic Birch Fan',      price: '₹15,200', oldPrice: '',         category: 'fans',     rating: 5, bgColor: '#e8e4dc' },
  { id: 3, name: 'Crystal Globe Pendant', price: '₹11,800', oldPrice: '₹14,500', category: 'lighting', rating: 4, bgColor: '#f5f0e8' },
  { id: 4, name: 'Orbit Blade Fan',       price: '₹18,000', oldPrice: '',         category: 'fans',     rating: 5, bgColor: '#2c2820' },
  { id: 5, name: 'Roma Chandelier',       price: '₹44,000', oldPrice: '₹55,000', category: 'lighting', rating: 5, bgColor: '#1e1c18' },
  { id: 6, name: 'Breeze Silent Fan',     price: '₹9,800',  oldPrice: '',         category: 'fans',     rating: 4, bgColor: '#f0ebe0' },
]

export default function BestSellers() {

  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProducts = products.filter((product) => {
    if (activeFilter === 'all') return true          // show everything
    return product.category === activeFilter         // show only matching category
  })

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <p className="text-yellow-600 text-xs tracking-widest uppercase mb-2">Top Picks</p>
            <h2 className="text-4xl font-bold">Best Sellers</h2>
          </div>

          <div className="flex gap-2">
            {['all', 'fans', 'lighting'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 text-sm capitalize border transition-colors ${
                  activeFilter === filter
                    ? 'bg-gray-900 text-white border-gray-900'   
                    : 'bg-white text-gray-600 border-gray-300 hover:border-gray-600'  
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">

              <div
                className="aspect-square flex items-center justify-center mb-4 relative overflow-hidden"
                style={{ backgroundColor: product.bgColor }}
              >
                <svg width="80" height="80" viewBox="0 0 100 100" fill="none" opacity="0.6">
                  <circle cx="50" cy="50" r="7" fill="#C9A84C"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7" transform="rotate(72 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7" transform="rotate(144 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7" transform="rotate(216 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7" transform="rotate(288 50 50)"/>
                </svg>

                <div className="absolute bottom-0 left-0 right-0 bg-gray-900 text-white text-center py-2 text-xs tracking-wide translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  Add to Cart
                </div>
              </div>

              <div className="flex gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={star <= product.rating ? 'text-yellow-500' : 'text-gray-200'}>
                    ★
                  </span>
                ))}
              </div>

              <h3 className="font-semibold text-gray-800 group-hover:text-yellow-600 transition-colors">
                {product.name}
              </h3>

              <div className="flex items-center gap-2 mt-1">
                <span className="font-medium">{product.price}</span>
                {product.oldPrice && (
                  <span className="text-gray-400 line-through text-sm">{product.oldPrice}</span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
