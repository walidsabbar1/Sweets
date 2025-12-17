import { PATTERNS } from '../utils/patterns';

export default function Hero() {
  return (
    <div className="relative min-h-[85vh] w-full flex items-center justify-center bg-morocco-dark overflow-hidden">
      
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541518763669-27fefd477444?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-overlay"
      ></div>

      {/* Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: PATTERNS.moroccanSimple }}
      ></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-morocco-dark via-transparent to-morocco-dark/30"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto transform translate-y-0 animate-fade-in-up">
        <span className="text-morocco-gold font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-6 block drop-shadow-md">
          Authentic Moroccan Patisserie
        </span>
        
        <h2 className="text-6xl md:text-8xl font-serif text-white mb-8 leading-tight drop-shadow-xl">
          Taste the <span className="text-morocco-gold italic">Heritage</span>
        </h2>
        
        <p className="text-morocco-cream/90 text-xl md:text-2xl max-w-2xl mx-auto font-light mb-10 leading-relaxed">
          Handcrafted Moroccan sweets made with saffron, almonds, and honey. 
          A journey of flavors delivered to your doorstep.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="px-10 py-4 bg-morocco-gold text-morocco-dark font-bold rounded-full hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            Order via WhatsApp
          </button>
          <button className="px-10 py-4 border border-white/30 text-white font-bold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all hover:border-white">
            View Collection
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-morocco-gold/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-morocco-gold rounded-full"></div>
        </div>
      </div>
    </div>
  );
}