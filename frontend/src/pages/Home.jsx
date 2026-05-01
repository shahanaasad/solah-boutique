import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import heroImage from '../assets/hero_bag.png';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
      title: "Sixteen Shades\nOf Elegance",
      subtitle: "Timeless styles. Premium quality. Designed for the modern you."
    },
    {
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1887&auto=format&fit=crop",
      title: "The Summer\nCollection",
      subtitle: "Breathe in the new season with our lightweight and airy pieces."
    },
    {
      image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=1870&auto=format&fit=crop",
      title: "Midnight\nNoir",
      subtitle: "Own the evening with absolute grace and sophistication."
    }
  ];

  const reviews = [
    { id: 1, name: "Aisha Patel", text: "The quality is simply unmatched. The moment I wore my Solah dress, I felt incredibly elegant and comfortable.", rating: 5 },
    { id: 2, name: "Sarah Jenkins", text: "Beautiful craftsmanship! The stitching and the fabric feel so luxurious. Truly a premium experience.", rating: 5 },
    { id: 3, name: "Meera Reddy", text: "I bought a saree from the Heritage collection and it exceeded all my expectations. Absolutely stunning.", rating: 5 }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-grow">
        <section className="relative h-[85vh] w-full overflow-hidden bg-charcoal">
          {heroSlides.map((slide, index) => (
            <div 
              key={index} 
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            >
              <div className="absolute inset-0 bg-charcoal/40 z-10"></div>
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover scale-105 transform origin-center animate-[kenburns_10s_ease-out_forwards]" />
              
              <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 md:px-24">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={index === currentSlide ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-5xl md:text-7xl font-serif text-warm-beige mb-6 leading-[1.1] whitespace-pre-line drop-shadow-md"
                >
                  {slide.title}
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={index === currentSlide ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-sm md:text-base text-warm-beige/90 max-w-md font-light leading-relaxed mb-10 drop-shadow-sm"
                >
                  {slide.subtitle}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={index === currentSlide ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Link to="/shop" className="inline-block px-10 py-4 bg-sage-green text-white text-xs uppercase tracking-[0.2em] hover:bg-sage-green/90 transition-colors duration-300">
                    Explore Collection
                  </Link>
                </motion.div>
              </div>
            </div>
          ))}

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-8 md:left-24 z-30 flex gap-3">
            {heroSlides.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1 transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-warm-beige' : 'w-4 bg-warm-beige/50'}`}
              />
            ))}
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="py-24 px-6 bg-warm-beige/20  transition-colors duration-300">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif text-charcoal  mb-4 transition-colors duration-300">What Our Customers Say</h2>
              <p className="text-sm tracking-widest uppercase text-charcoal/60  transition-colors duration-300">Testimonials</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews.map((review, i) => (
                <motion.div 
                  key={review.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className="bg-surface  p-8 shadow-sm border border-soft-taupe/10  hover:-translate-y-2 transition-transform duration-500"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star key={idx} size={16} className="text-sage-green" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-charcoal/80  italic mb-6 leading-relaxed transition-colors duration-300">
                    "{review.text}"
                  </p>
                  <p className="font-serif text-charcoal  transition-colors duration-300">- {review.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
