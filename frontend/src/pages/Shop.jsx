import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import api from '../utils/api';
import { Search } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch categories");
    }
  };

  const fetchProducts = async (name = '', categoryId = null) => {
    setLoading(true);
    try {
      let url = `/products?name=${name}`;
      if (categoryId) {
        url += `&categoryId=${categoryId}`;
      }
      const response = await api.get(url);
      // Assuming response.data is a Page object containing content array
      if (response.data.content) {
        setProducts(response.data.content);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(searchTerm, selectedCategory);
  };

  const handleCategorySelect = (categoryId) => {
    const newCategory = selectedCategory === categoryId ? null : categoryId;
    setSelectedCategory(newCategory);
    fetchProducts(searchTerm, newCategory);
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow w-full max-w-[1400px] mx-auto px-6 py-12 md:py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif text-charcoal  mb-4 transition-colors duration-300">The Collection</h1>
            <p className="text-charcoal/60  font-light tracking-wide max-w-lg text-sm transition-colors duration-300">
              Explore our curated selection of premium pieces, designed with timeless elegance and modern sophistication.
            </p>
          </div>

          <div className="mt-8 md:mt-0 w-full md:w-auto">
            <form onSubmit={handleSearch} className="relative">
              <input 
                type="text" 
                placeholder="Search collection..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 border-b border-charcoal/30  bg-transparent py-2 pl-2 pr-8 text-sm focus:outline-none focus:border-sage-green  text-charcoal  transition-colors font-light placeholder:text-charcoal/40 "
              />
              <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-charcoal/50  hover:text-sage-green  transition-colors">
                <Search size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto gap-4 pb-4 mb-8 scrollbar-hide">
          <button 
            onClick={() => handleCategorySelect(null)}
            className={`whitespace-nowrap px-6 py-2 rounded-full text-xs tracking-widest uppercase transition-colors duration-300 ${selectedCategory === null ? 'bg-charcoal text-white  ' : 'border border-charcoal/20  text-charcoal  hover:border-sage-green  hover:text-sage-green '}`}
          >
            All Pieces
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-xs tracking-widest uppercase transition-colors duration-300 ${selectedCategory === cat.id ? 'bg-charcoal text-white  ' : 'border border-charcoal/20  text-charcoal  hover:border-sage-green  hover:text-sage-green '}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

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
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center text-charcoal/60  transition-colors duration-300">
            <p className="text-lg font-serif italic mb-2">No pieces found.</p>
            <p className="text-sm font-light">Try adjusting your search criteria or category filter.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Shop;
