import { ShoppingBasket, Menu } from 'lucide-react';
import { useCartStore } from '../store';
import { useState, useEffect } from 'react';

export default function Header() {
  const { cart, toggleCart } = useCartStore();
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
        ? 'bg-morocco-cream/90 backdrop-blur-md shadow-md py-2 border-b border-morocco-gold/20' 
        : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        
        {/* Mobile Menu Trigger (Visual only for now) */}
        <button className="md:hidden text-morocco-dark hover:text-morocco-gold transition-colors">
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 border-2 border-morocco-gold rounded-full flex items-center justify-center bg-white shadow-sm group-hover:shadow-md transition-all group-hover:scale-105">
            <span className="text-morocco-blue font-serif font-bold text-2xl mt-1">D</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-morocco-dark tracking-wide">
            Dar <span className="text-morocco-gold">Halawiyat</span>
          </h1>
        </div>

        {/* Desktop Nav (Placeholder for future) */}
        <nav className="hidden md:flex items-center gap-8 font-serif text-morocco-dark">
          {['Shop', 'Our Story', 'Contact'].map((item) => (
            <a key={item} href="#" className="hover:text-morocco-gold transition-colors text-lg relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-morocco-gold transition-all group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Cart Trigger */}
        <button 
          onClick={toggleCart}
          className="relative p-2 hover:bg-morocco-gold/10 rounded-full transition-colors group"
        >
          <ShoppingBasket className="w-7 h-7 text-morocco-dark group-hover:text-morocco-gold transition-colors" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-morocco-red text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm animate-bounce">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}