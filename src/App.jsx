import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductCard from './components/ProductCard'
import CartSidebar from './components/CartSidebar'
import { PATTERNS } from './utils/patterns'

export default function App() {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  // Fetch Products
  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from('products').select('*')
      if (!error) setProducts(data)
      setLoading(false)
    }
    fetchProducts()
  }, [])

  // Filter Logic
  const filteredProducts = category === 'All' 
    ? products 
    : products.filter(p => p.category_id === category)

  return (
    <div className="min-h-screen bg-morocco-cream font-sans text-morocco-dark selection:bg-morocco-gold selection:text-white">
      <Header />
      <Hero />
      <CartSidebar />

      <main className="relative max-w-7xl mx-auto px-6 py-20">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: PATTERNS.moroccanSimple }}
        ></div>

        {/* Section Heading */}
        <div className="text-center mb-16 relative z-10">
          <span className="text-morocco-gold font-bold tracking-widest uppercase text-sm block mb-2">Our Collection</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-morocco-dark">Curated Delights</h2>
          <div className="w-24 h-1 bg-morocco-gold mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center flex-wrap gap-4 mb-16 relative z-10">
          {['All', 'Sweets', 'Savory', 'Drinks'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-8 py-3 rounded-full font-serif font-bold text-lg transition-all duration-300 ${
                category === cat 
                ? 'bg-morocco-dark text-white shadow-lg transform -translate-y-1' 
                : 'bg-white text-gray-500 border border-morocco-sand hover:border-morocco-gold hover:text-morocco-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 min-h-[400px]">
             <div className="w-16 h-16 border-4 border-morocco-sand border-t-morocco-gold rounded-full animate-spin"></div>
             <p className="mt-4 font-serif text-morocco-dark animate-pulse">Preparing the oven...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 xl:gap-10 relative z-10">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      
      {/* Premium Footer */}
      <footer className="bg-morocco-dark text-white pt-20 pb-8 relative overflow-hidden">
        {/* Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: PATTERNS.moroccanSimple }}
        ></div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10 mb-16">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-serif font-bold text-morocco-gold mb-4">Dar Halawiyat</h3>
            <p className="text-gray-400 leading-relaxed">
              Authentic Moroccan patisserie bringing the heritage of taste to your table. Handmade with love and tradition.
            </p>
          </div>

          {/* Links */}
          <div className="text-center">
            <h4 className="font-serif font-bold text-xl mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-morocco-gold transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-morocco-gold transition-colors">Menu</a></li>
              <li><a href="#" className="hover:text-morocco-gold transition-colors">Catering</a></li>
              <li><a href="#" className="hover:text-morocco-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="text-center md:text-right">
             <h4 className="font-serif font-bold text-xl mb-6 text-white">Join Our Table</h4>
             <p className="text-gray-400 text-sm mb-4">Subscribe for seasonal specials.</p>
             <div className="flex">
               <input 
                 placeholder="Your email" 
                 className="bg-white/10 border border-white/20 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:border-morocco-gold text-white"
               />
               <button className="bg-morocco-gold text-morocco-dark px-6 py-2 rounded-r-lg font-bold hover:bg-white transition-colors">
                 Join
               </button>
             </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm relative z-10 font-serif">
          <p>© 2025 Dar Halawiyat. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}