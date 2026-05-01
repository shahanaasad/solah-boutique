import React from 'react';
import Logo from './Logo';
import { Search, User, Heart, ShoppingBag, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../hooks/useDarkMode';

const Navbar = () => {
  const isLoggedIn = !!localStorage.getItem('accessToken');
  const { isDark, toggleDarkMode } = useDarkMode();
  
  return (
    <nav className="w-full bg-warm-beige/80  backdrop-blur-md z-40 border-b border-soft-taupe/20  sticky top-0 transition-colors duration-300">
      <div className="w-full px-8 py-4 flex justify-between items-center">
        
        {/* Logo & Brand */}
        <Logo variant="header" />

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.15em] text-charcoal  font-medium transition-colors duration-300">
          <a href="/" className="hover:text-sage-green  transition-colors">Home</a>
          <a href="/shop" className="hover:text-sage-green transition-colors">Shop</a>
          <a href="/collections" className="hover:text-sage-green transition-colors">Collections</a>
          <a href="/about" className="hover:text-sage-green transition-colors">About</a>
        </div>

        {/* Icons */}
        <div className="flex gap-6 text-charcoal  items-center transition-colors duration-300">
          <button onClick={toggleDarkMode} className="hover:text-sage-green transition-colors">
            {isDark ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          </button>
          <button className="hover:text-sage-green transition-colors"><Search size={18} strokeWidth={1.5} /></button>
          <Link to={isLoggedIn ? "/orders" : "/login"} className="hover:text-sage-green transition-colors"><User size={18} strokeWidth={1.5} /></Link>
          <a href="/wishlist" className="relative hover:text-sage-green transition-colors">
            <Heart size={18} strokeWidth={1.5} />
            {/* Dynamic count will be added here later */}
          </a>
          <a href="/cart" className="relative hover:text-sage-green transition-colors">
            <ShoppingBag size={18} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
