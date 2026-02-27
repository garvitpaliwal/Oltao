export default function Hero() {
  return (
    <section className="bg-gray-900 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

        <div className="flex-1">
          <p className="text-yellow-500 text-sm tracking-widest uppercase mb-4">
            New Collection 2024
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            The Art of <br />
            <span className="text-yellow-400 italic">Effortless</span> <br />
            Elegance
          </h1>

          <p className="text-gray-400 text-base mb-8 max-w-sm">
            Premium ceiling fans and chandeliers that transform your home into a work of art.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-yellow-600 hover:bg-yellow-500 text-white px-8 py-3 text-sm tracking-wide transition-colors">
              Shop Collection
            </button>
            <button className="border border-gray-500 hover:border-yellow-500 text-gray-300 hover:text-yellow-400 px-8 py-3 text-sm tracking-wide transition-colors">
              Explore Catalogue
            </button>
          </div>

          {/* Stats row */}
          <div className="flex gap-10 mt-12 pt-8 border-t border-gray-700">
            <div>
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">50K+</div>
              <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">Happy Homes</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">15+</div>
              <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">Years</div>
            </div>
          </div>
        </div>

        
        <div className="flex-1 flex justify-center opacity-60">
          <svg width="300" height="300" viewBox="0 0 300 300" fill="none">
            
            <line x1="150" y1="20" x2="150" y2="130" stroke="#C9A84C" strokeWidth="3"/>
          
            <circle cx="150" cy="130" r="10" fill="#C9A84C"/>
            
            <ellipse cx="150" cy="75" rx="15" ry="45" fill="#C9A84C" opacity="0.6" transform="rotate(0 150 130)"/>
            <ellipse cx="150" cy="75" rx="15" ry="45" fill="#C9A84C" opacity="0.6" transform="rotate(72 150 130)"/>
            <ellipse cx="150" cy="75" rx="15" ry="45" fill="#C9A84C" opacity="0.6" transform="rotate(144 150 130)"/>
            <ellipse cx="150" cy="75" rx="15" ry="45" fill="#C9A84C" opacity="0.6" transform="rotate(216 150 130)"/>
            <ellipse cx="150" cy="75" rx="15" ry="45" fill="#C9A84C" opacity="0.6" transform="rotate(288 150 130)"/>
            
            <circle cx="150" cy="130" r="80" stroke="#C9A84C" strokeWidth="0.5" opacity="0.3"/>
            <circle cx="150" cy="130" r="120" stroke="#C9A84C" strokeWidth="0.5" opacity="0.2"/>
          </svg>
        </div>

      </div>
    </section>
  )
}
