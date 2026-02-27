const reviews = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    stars: 5,
    text: 'The Regalia fan completely transformed our living room. Silent motor, beautiful finish. Best purchase of the year!',
  },
  {
    name: 'Arjun Mehta',
    location: 'Bangalore',
    stars: 5,
    text: 'Exceptional quality and great after-sales service. The fan has been running silently for 8 months. Highly recommend!',
  },
  {
    name: 'Kavitha Reddy',
    location: 'Hyderabad',
    stars: 5,
    text: 'Got the crystal chandelier for our dining room and all guests are amazed. The light play is absolutely magical!',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-yellow-600 text-xs tracking-widest uppercase mb-2">Reviews</p>
          <h2 className="text-4xl font-bold">What People Are Saying</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-6 shadow-sm">

              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-yellow-500 text-lg">★</span>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed italic mb-6">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3 border-t pt-4">
                <div className="w-10 h-10 rounded-full bg-yellow-600 text-white flex items-center justify-center text-sm font-bold">
                  {review.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{review.name}</p>
                  <p className="text-gray-400 text-xs">{review.location}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
