import React from 'react';
import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { Feather, Heart, Leaf } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const About = () => {
  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans transition-colors duration-300">
      <Navbar />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-charcoal/30 z-10"></div>
          <img 
            src="/assets/about_hero.png" 
            alt="Solah Boutique Fashion" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="relative z-20 text-center text-warm-beige px-6"
          >
            <h1 className="text-5xl md:text-7xl font-serif mb-6 drop-shadow-lg">Our Story</h1>
            <p className="text-sm md:text-base uppercase tracking-[0.3em] font-medium opacity-90 drop-shadow-md">
              Solah : Sixteen Shades Of Elegance
            </p>
          </motion.div>
        </section>

        {/* BRAND STORY */}
        <section className="py-24 px-6 max-w-[800px] mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-charcoal  mb-8 transition-colors duration-300">The Essence of Solah</h2>
            <div className="space-y-6 text-charcoal/80  leading-relaxed transition-colors duration-300">
              <p>
                Born from a passion for timeless aesthetics, Solah Boutique was inspired by the beauty of subtle sophistication. We believe that true elegance doesn't shout; it whispers. Our collections are carefully curated to embrace the delicate balance between modern minimalism and classic grace.
              </p>
              <p>
                Every shade, every texture, and every silhouette is chosen to celebrate the feminine spirit. We blend heritage craftsmanship with contemporary design to create pieces that not only look beautiful but feel profoundly personal. Solah is more than fashion—it's an expression of your most elegant self.
              </p>
            </div>
          </motion.div>
        </section>

        {/* VALUES SECTION */}
        <section className="py-24 bg-warm-beige/30  transition-colors duration-300 border-y border-soft-taupe/20 ">
          <div className="max-w-[1200px] mx-auto px-6">
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center"
            >
              {/* Value 1 */}
              <motion.div variants={fadeIn} className="flex flex-col items-center group">
                <div className="w-16 h-16 rounded-full bg-sage-green/10 dark:bg-sage-green/20 flex items-center justify-center text-sage-green mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Feather size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif text-charcoal  mb-4 transition-colors duration-300">Craftsmanship</h3>
                <p className="text-sm text-charcoal/70 /70 leading-relaxed transition-colors duration-300">
                  Meticulous attention to detail and uncompromising quality in every stitch, ensuring pieces that endure beautifully.
                </p>
              </motion.div>

              {/* Value 2 */}
              <motion.div variants={fadeIn} className="flex flex-col items-center group">
                <div className="w-16 h-16 rounded-full bg-sage-green/10 dark:bg-sage-green/20 flex items-center justify-center text-sage-green mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Heart size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif text-charcoal  mb-4 transition-colors duration-300">Elegance</h3>
                <p className="text-sm text-charcoal/70 /70 leading-relaxed transition-colors duration-300">
                  Timeless silhouettes designed to highlight natural beauty, bringing effortless grace to your everyday wardrobe.
                </p>
              </motion.div>

              {/* Value 3 */}
              <motion.div variants={fadeIn} className="flex flex-col items-center group">
                <div className="w-16 h-16 rounded-full bg-sage-green/10 dark:bg-sage-green/20 flex items-center justify-center text-sage-green mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Leaf size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif text-charcoal  mb-4 transition-colors duration-300">Sustainability</h3>
                <p className="text-sm text-charcoal/70 /70 leading-relaxed transition-colors duration-300">
                  Consciously sourced materials and ethical practices that respect both the artisan and our environment.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* IMAGE + TEXT SPLIT SECTION */}
        <section className="max-w-[1200px] mx-auto px-6 py-24">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img 
                  src="/assets/about_split.png" 
                  alt="Elegant details" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              <h2 className="text-3xl md:text-5xl font-serif text-charcoal  mb-6 leading-tight transition-colors duration-300">
                Designed for <br/>
                <span className="italic text-sage-green">Every Shade</span> of You
              </h2>
              <p className="text-charcoal/80  leading-relaxed mb-8 transition-colors duration-300">
                Whether you are seeking the perfect statement piece for a grand celebration or a delicate touch of luxury for your daily routine, our curated collections adapt to your lifestyle. We believe that fashion should empower, comfort, and elevate your presence in any room you walk into.
              </p>
              <a href="/shop" className="inline-block border-b border-charcoal dark:border-warm-beige text-charcoal  pb-1 text-sm tracking-widest uppercase hover:text-sage-green  hover:border-sage-green transition-colors duration-300">
                Explore The Collection
              </a>
            </motion.div>
          </div>
        </section>

        {/* SIGNATURE LINE */}
        <section className="py-32 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="font-serif text-2xl md:text-4xl text-sage-green italic max-w-[800px] mx-auto leading-relaxed">
              "Every piece tells a story of grace and individuality."
            </p>
          </motion.div>
        </section>
      </main>
    </div>
  );
};

export default About;
