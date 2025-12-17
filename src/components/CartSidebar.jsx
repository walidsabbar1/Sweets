import { X, Send, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store';
import { useState } from 'react';

export default function CartSidebar() {
  const { cart, isOpen, toggleCart, removeFromCart, updateQuantity, totalPrice } = useCartStore();
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', note: '' });

  if (!isOpen) return null;

  const total = totalPrice(cart);

  const handleCheckout = (e) => {
    e.preventDefault();
    const itemsList = cart.map(item => 
      `▪️ ${item.name} (x${item.quantity}) - ${item.price * item.quantity} DH`
    ).join('%0A');
    const message = `*Salam! I want to order:*%0A%0A${itemsList}%0A%0A*💰 Total: ${total} DH*%0A%0A------------------%0A*👤 Customer Info:*%0AName: ${formData.name}%0A📱 Phone: ${formData.phone}%0A📍 Address: ${formData.address}%0A📝 Note: ${formData.note}`;
    const phoneNumber = "212600000000"; 
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-morocco-dark/60 backdrop-blur-sm transition-opacity" 
        onClick={toggleCart}
      ></div>

      {/* Sidebar Panel */}
      <div className="relative bg-morocco-cream w-full max-w-md h-full shadow-2xl flex flex-col border-l-4 border-morocco-gold transform transition-transform duration-300">
        
        {/* Header */}
        <div className="p-6 bg-white border-b border-morocco-sand flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-morocco-gold" />
            <h2 className="font-serif text-2xl text-morocco-dark font-bold">Your Tray</h2>
          </div>
          <button onClick={toggleCart} className="hover:rotate-90 transition-transform duration-300 text-gray-400 hover:text-morocco-red">
            <X size={28} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-morocco-cream">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <ShoppingBag size={64} className="mb-4 text-morocco-gold/50" />
              <p className="font-serif text-xl text-morocco-dark">Your tray is empty</p>
              <p className="text-sm text-gray-500">Add some sweets to get started!</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-card border border-morocco-sand/20 group hover:border-morocco-gold/50 transition-colors">
                <img src={item.image_url} className="w-20 h-20 object-cover rounded-lg shadow-sm" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-morocco-dark font-serif text-lg">{item.name}</h4>
                    <div className="text-morocco-blue font-bold">{item.price} DH</div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center hover:bg-white rounded shadow-sm text-gray-600">-</button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center hover:bg-white rounded shadow-sm text-gray-600">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-morocco-red transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Form */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-morocco-sand shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)] z-10">
            <div className="flex justify-between mb-6 text-2xl font-bold font-serif text-morocco-dark border-b border-dashed border-gray-200 pb-4">
              <span>Total</span>
              <span className="text-morocco-gold">{total} DH</span>
            </div>
            
            <form onSubmit={handleCheckout} className="space-y-4">
              <input 
                required placeholder="Full Name" 
                className="w-full p-3 bg-morocco-cream border border-morocco-sand rounded-lg focus:ring-2 focus:ring-morocco-gold focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <input 
                required placeholder="Phone Number" type="tel"
                className="w-full p-3 bg-morocco-cream border border-morocco-sand rounded-lg focus:ring-2 focus:ring-morocco-gold focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
              <input 
                required placeholder="Delivery Address" 
                className="w-full p-3 bg-morocco-cream border border-morocco-sand rounded-lg focus:ring-2 focus:ring-morocco-gold focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
              
              <button 
                type="submit"
                className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#20bd5a] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <Send size={20} />
                <span className="tracking-wide text-lg">Order via WhatsApp</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}