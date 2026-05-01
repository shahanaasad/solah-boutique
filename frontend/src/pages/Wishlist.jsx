import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await api.get('/wishlist');
      setWishlistItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow w-full max-w-[1400px] mx-auto px-6 py-12 md:py-20">
        <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Saved Pieces</h1>
        <p className="text-charcoal/60 font-light tracking-wide max-w-lg text-sm mb-12">
          Your personal curation of elegant finds.
        </p>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="animate-pulse">
                <div className="bg-soft-taupe/20 aspect-[3/4] mb-4 w-full"></div>
                <div className="h-4 bg-soft-taupe/20 w-3/4 mx-auto mb-2"></div>
                <div className="h-3 bg-soft-taupe/20 w-1/4 mx-auto"></div>
              </div>
            ))}
          </div>
        ) : wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {wishlistItems.map(item => (
              <ProductCard key={item.id} product={item.product} isWishlistedInit={true} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center text-charcoal/60">
            <p className="text-lg font-serif italic mb-2">Your wishlist is empty.</p>
            <p className="text-sm font-light mb-6">Discover pieces you'll love and save them for later.</p>
            <button 
              onClick={() => navigate('/shop')}
              className="bg-sage-green text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-charcoal transition-colors"
            >
              Explore Collection
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Wishlist;
