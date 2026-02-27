const features = [
  {
    emoji: '⭐',
    title: 'Premium Craftsmanship',
    description: 'Each piece is made using the finest materials for lasting beauty and performance.',
  },
  {
    emoji: '🛡️',
    title: '5-Year Warranty',
    description: 'Industry-leading warranty on all motor components for complete peace of mind.',
  },
  {
    emoji: '📱',
    title: 'Smart Control',
    description: 'App & remote-controlled with voice assistant compatibility.',
  },
  {
    emoji: '🔧',
    title: 'Free Installation',
    description: 'Complimentary professional installation by certified technicians.',
  },
]

export default function Features() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-yellow-500 text-xs tracking-widest uppercase mb-3">Our Promise</p>
          <h2 className="text-4xl font-bold">Why Choose OLTAO?</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl mb-4">{feature.emoji}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
