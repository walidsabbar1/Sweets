import { Plus } from 'lucide-react';
import { useCartStore } from '../store';

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleImageError = (e) => {
    e.target.src = "https://placehold.co/600x400/FDFBF7/D4AF37?text=Dar+Halawiyat";
  };

  return (
    <div className="group relative bg-white rounded-t-[2rem] rounded-b-xl overflow-hidden hover:shadow-float transition-all duration-500 border border-morocco-sand/30">
      
      {/* Image Container with Overlay */}
      <div className="h-64 overflow-hidden relative">
        <div className="absolute inset-0 bg-morocco-dark/0 group-hover:bg-morocco-dark/10 transition-colors z-10 transition-opacity duration-500"></div>
        <img 
          src={product.image_url || "https://via.placeholder.com/300"} 
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        
        {/* Floating Price Tag */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full shadow-sm z-20">
          <span className="text-morocco-dark font-serif font-bold text-lg">{product.price} DH</span>
        </div>
      </div>
      
      <div className="p-6 relative">
        {/* Decorative divider */}
        <div className="w-12 h-1 bg-morocco-gold/30 mx-auto mb-4 rounded-full"></div>

        <h3 className="font-serif text-2xl font-bold text-morocco-dark mb-2 text-center group-hover:text-morocco-blue transition-colors">
          {product.name}
        </h3>
        
        <p className="text-gray-500 text-sm mb-6 text-center line-clamp-2 leading-relaxed font-light">
          {product.description}
        </p>
        
        <button 
          onClick={() => addToCart(product)}
          className="w-full bg-morocco-dark text-white py-3 rounded-full flex items-center justify-center gap-2 hover:bg-morocco-gold hover:text-morocco-dark transition-all duration-300 shadow-md group-hover:shadow-lg transform active:scale-95"
        >
          <span className="uppercase tracking-widest text-xs font-bold">Add to Tray</span>
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}