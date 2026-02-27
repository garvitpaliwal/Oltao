export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-14">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-10">

          <div>
            <h3 className="text-white text-xl font-bold tracking-widest mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              OLTAO
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              Premium ceiling fans and lighting since 2009.
            </p>
            <p className="text-xs">📍 Mumbai, India</p>
            <p className="text-xs mt-1">📞 +91 98765 43210</p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Ceiling Fans</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Chandeliers</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Pendant Lights</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Wall Lights</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Smart Fans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 OLTAO. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
