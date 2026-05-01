import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, isWishlistedInit = false }) => {
  const [isWishlisted, setIsWishlisted] = useState(isWishlistedInit);
  const navigate = useNavigate();

  const toggleWishlist = async (e) => {
    e.stopPropagation();
    try {
      if (isWishlisted) {
        await api.delete(`/wishlist/remove/${product.id}`);
        setIsWishlisted(false);
        toast.success('Removed from wishlist');
      } else {
        await api.post(`/wishlist/add?productId=${product.id}`);
        setIsWishlisted(true);
        toast.success('Added to wishlist');
      }
    } catch (err) {
      if(err.response?.status === 401) {
        toast.error('Please login to save to wishlist');
      } else {
        toast.error('Failed to update wishlist');
      }
    }
  };

  const addToCart = async (e) => {
    e.stopPropagation();
    try {
      await api.post('/cart/add', { productId: product.id, quantity: 1 });
      toast.success('Added to shopping bag');
    } catch (err) {
      if(err.response?.status === 401) {
        toast.error('Please login to add to bag');
      } else {
        toast.error('Failed to add to bag');
      }
    }
  };

  return (
    <motion.div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="group flex flex-col cursor-pointer bg-transparent relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-surface mb-4">
        {/* Product Image */}
        <img 
          src={product.imageUrl || 'https://via.placeholder.com/300x400?text=No+Image'} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Wishlist Heart */}
        <button 
          onClick={toggleWishlist}
          className="absolute top-4 right-4 z-10 text-charcoal bg-surface/70 backdrop-blur rounded-full p-2 hover:bg-surface hover:text-red-500 transition-colors shadow-sm"
        >
          <AnimatePresence mode="wait">
            {isWishlisted ? (
              <motion.div key="filled" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                <Heart size={16} fill="currentColor" className="text-red-500" />
              </motion.div>
            ) : (
              <motion.div key="outline" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                <Heart size={16} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Quick Add overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button 
            onClick={addToCart}
            className="w-full bg-sage-green text-white py-3 text-xs uppercase tracking-widest hover:bg-charcoal transition-colors"
          >
            Quick Add
          </button>
        </div>
      </div>
      
      {/* Product Details */}
      <div className="flex flex-col items-center text-center px-2">
        <h3 className="font-serif text-lg text-charcoal  mb-1 group-hover:text-sage-green dark:group-hover:text-sage-green transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-charcoal/60  font-light tracking-wide">
          ${product.price?.toFixed(2)}
        </p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
