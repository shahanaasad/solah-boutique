import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCartItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (id, currentQty, delta) => {
    const newQty = currentQty + delta;
    if (newQty < 1) return;
    
    // Optimistic UI
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item));
    
    try {
      await api.put(`/cart/update/${id}?quantity=${newQty}`);
    } catch (err) {
      toast.error('Failed to update quantity');
      fetchCart(); // Revert
    }
  };

  const removeItem = async (id) => {
    // Optimistic UI
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast.success('Removed from cart');
    
    try {
      await api.delete(`/cart/remove/${id}`);
    } catch (err) {
      toast.error('Failed to remove item');
      fetchCart(); // Revert
    }
  };

  const total = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow w-full max-w-[1000px] mx-auto px-6 py-12 md:py-20">
        <h1 className="text-4xl font-serif text-charcoal mb-12">Shopping Bag</h1>

        {loading ? (
          <div className="animate-pulse flex flex-col gap-8">
            <div className="h-32 bg-soft-taupe/20 w-full rounded"></div>
            <div className="h-32 bg-soft-taupe/20 w-full rounded"></div>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-charcoal/60 text-lg mb-6">Your shopping bag is empty.</p>
            <button 
              onClick={() => navigate('/shop')}
              className="bg-sage-green text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-charcoal transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items */}
            <div className="flex-grow flex flex-col gap-8">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-6 border-b border-soft-taupe/30 pb-8">
                  <div className="w-24 h-32 bg-soft-taupe/10 flex-shrink-0">
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-serif text-lg text-charcoal">{item.product.name}</h3>
                        <p className="text-sm text-charcoal/60 mt-1">${item.product.price.toFixed(2)}</p>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-charcoal/40 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <div className="flex items-center border border-charcoal/20">
                        <button onClick={() => updateQuantity(item.id, item.quantity, -1)} className="px-3 py-1 hover:bg-soft-taupe/20"><Minus size={14} /></button>
                        <span className="px-4 text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity, 1)} className="px-3 py-1 hover:bg-soft-taupe/20"><Plus size={14} /></button>
                      </div>
                      <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-80 bg-warm-beige/20 p-8 h-fit border border-soft-taupe/20">
              <h2 className="font-serif text-xl mb-6">Order Summary</h2>
              <div className="flex justify-between mb-4 text-sm text-charcoal/80">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-6 text-sm text-charcoal/80">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between border-t border-soft-taupe/30 pt-4 mb-8">
                <span className="font-serif">Total</span>
                <span className="font-medium">${total.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-charcoal text-white py-4 text-sm uppercase tracking-widest hover:bg-sage-green transition-colors"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;
