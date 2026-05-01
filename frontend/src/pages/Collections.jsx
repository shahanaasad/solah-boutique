import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Collections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const res = await api.get('/collections');
        setCollections(res.data);
      } catch (error) {
        console.error("Failed to load collections");
      } finally {
        setLoading(false);
      }
    };
    fetchCollections();
  }, []);

  const getSpanClass = (gridSpan) => {
    switch(gridSpan) {
      case 'LARGE': return "md:col-span-2 md:row-span-2";
      case 'MEDIUM': return "md:col-span-2 md:row-span-1";
      case 'SMALL': default: return "md:col-span-1 md:row-span-1";
    }
  };


  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans transition-colors duration-300">
      <Navbar />

      <main className="flex-grow max-w-[1400px] mx-auto w-full px-6 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-charcoal  mb-4 transition-colors duration-300">Curated Collections</h1>
          <p className="text-sm tracking-widest uppercase text-charcoal/60  transition-colors duration-300">
            Discover the seasons most coveted pieces
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {loading ? (
            // Skeleton Loaders
            [1, 2, 3, 4].map(i => (
              <div key={i} className={`bg-soft-taupe/20 animate-pulse rounded-sm ${i === 1 ? 'md:col-span-2 md:row-span-2' : 'md:col-span-1 md:row-span-1'}`} />
            ))
          ) : collections.length === 0 ? (
            <div className="col-span-full py-20 text-center flex flex-col items-center justify-center text-charcoal/50">
              <p className="font-serif text-2xl mb-2">No collections yet</p>
              <p className="text-sm font-light">Check back later for curated selections.</p>
            </div>
          ) : (
            collections.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onClick={() => navigate(item.categoryName ? `/shop?category=${item.categoryName}` : '/shop')}
                className={`relative overflow-hidden group cursor-pointer ${getSpanClass(item.gridSpan)}`}
              >
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/40 transition-colors duration-500 z-10"></div>
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-warm-beige p-6 text-center opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-xs tracking-[0.2em] uppercase mb-2 drop-shadow-md">{item.subtitle}</p>
                  <h2 className="text-3xl font-serif drop-shadow-lg">{item.title}</h2>
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <span className="border-b border-warm-beige pb-1 text-sm tracking-widest uppercase">Explore</span>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Collections;
