const collections = [
  { name: 'Classic Series',  count: '48 Products', bgColor: '#1a1814', textColor: 'white' },
  { name: 'Blade Series',    count: '32 Products', bgColor: '#e8e4dc', textColor: '#2c2c2c' },
  { name: 'Pendant Series',  count: '26 Products', bgColor: '#f5f0e8', textColor: '#2c2c2c' },
  { name: 'Luxury Series',   count: '18 Products', bgColor: '#2c2218', textColor: 'white' },
]

export default function Collections() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-yellow-600 text-xs tracking-widest uppercase mb-2">Browse</p>
          <h2 className="text-4xl font-bold">Our Collections</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="p-8 text-center cursor-pointer hover:scale-105 transition-transform duration-300"
              style={{ backgroundColor: collection.bgColor }}
            >
              {/* Simple fan icon */}
              <div className="flex justify-center mb-6">
                <svg width="60" height="60" viewBox="0 0 100 100" fill="none" opacity="0.7">
                  <circle cx="50" cy="50" r="7" fill="#C9A84C"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.6"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.6" transform="rotate(72 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.6" transform="rotate(144 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.6" transform="rotate(216 50 50)"/>
                  <ellipse cx="50" cy="22" rx="8" ry="20" fill="#C9A84C" opacity="0.6" transform="rotate(288 50 50)"/>
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-1" style={{ color: collection.textColor }}>
                {collection.name}
              </h3>
              <p className="text-yellow-600 text-xs tracking-wide">{collection.count}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
