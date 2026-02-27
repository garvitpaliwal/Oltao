import Navbar       from '@/components/Navbar'
import Hero         from '@/components/Hero'
import NewArrivals  from '@/components/NewArrivals'
import Features     from '@/components/Features'
import Collections  from '@/components/Collections'
import BestSellers  from '@/components/BestSellers'
import Testimonials from '@/components/Testimonials'
import Newsletter   from '@/components/Newsletter'
import Footer       from '@/components/Footer'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <NewArrivals />
      <Features />
      <Collections />
      <BestSellers />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
