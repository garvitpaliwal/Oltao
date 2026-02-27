const products = [
  {
    id: 1,
    name: 'Aurelius Chandelier Fan',
    category: 'Ceiling Fan + Light',
    price: '₹18,500',
    badge: 'Bestseller',
    bgColor: '#1a1a1a',
  },
  {
    id: 2,
    name: 'Lumina Crystal Drop',
    category: 'Chandelier',
    price: '₹32,000',
    badge: 'New',
    bgColor: '#f5f0e8',
  },
  {
    id: 3,
    name: 'Ventus Slim Blade',
    category: 'Modern Ceiling Fan',
    price: '₹12,800',
    badge: 'New',
    bgColor: '#e8e4dc',
  },
  {
    id: 4,
    name: 'Aura Pendant Light',
    category: 'Pendant Light',
    price: '₹8,200',
    badge: '',
    bgColor: '#f0ebe0',
  },
]

export default function NewArrivals() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-yellow-600 text-xs tracking-widest uppercase mb-2">Featured</p>
            <h2 className="text-4xl font-bold">New Arrivals</h2>
          </div>
          <a href="#" className="text-sm underline hover:text-yellow-600">View All</a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="cursor-pointer group">

              <div
                className="aspect-square flex items-center justify-center mb-4 relative overflow-hidden"
                style={{ backgroundColor: product.bgColor }}
              >
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-yellow-600 text-white text-xs px-2 py-1">
                    {product.badge}
                  </span>
                )}

                <svg width="80" height="80" viewBox="0 0 100 100" fill="none" opacity="0.6">
                  <circle cx="50" cy="50" r="8" fill="#C9A84C"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7" transform="rotate(72 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7" transform="rotate(144 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7" transform="rotate(216 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.7" transform="rotate(288 50 50)"/>
                </svg>

                <div className="absolute bottom-0 left-0 right-0 bg-gray-900 text-white text-center py-2 text-xs tracking-wider translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  Quick View
                </div>
              </div>

              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">{product.category}</p>
              <h3 className="font-semibold text-gray-800 group-hover:text-yellow-600 transition-colors">{product.name}</h3>
              <p className="text-gray-700 mt-1 font-medium">{product.price}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
