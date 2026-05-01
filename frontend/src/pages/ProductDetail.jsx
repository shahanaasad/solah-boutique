import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { Heart, Plus, Minus, ChevronRight, ShoppingBag } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    fetchProductDetails();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchProductDetails = async () => {
    setLoading(true);
    try {
      // Fetch Product
      const res = await api.get(`/products/${id}`);
      setProduct(res.data);
      
      // Fetch Related Products (same category)
      if (res.data.categoryId) {
        const relatedRes = await api.get(`/products?categoryId=${res.data.categoryId}`);
        // Filter out current product and take up to 4
        const filteredRelated = (relatedRes.data.content || []).filter(p => p.id !== res.data.id).slice(0, 4);
        setRelatedProducts(filteredRelated);
      }

      // Check if wishlisted (optional: we can fetch wishlist and see if it's there)
      try {
        const wishlistRes = await api.get('/wishlist');
        const found = wishlistRes.data.some(item => item.product.id === res.data.id);
        setIsWishlisted(found);
      } catch (err) {
        // User might not be logged in, ignore silently
      }

    } catch (err) {
      console.error(err);
      toast.error('Product not found');
      navigate('/shop');
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= (product?.stock || 1)) {
      setQuantity(newQty);
    }
  };

  const toggleWishlist = async () => {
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

  const addToCart = async () => {
    try {
      await api.post('/cart/add', { productId: product.id, quantity });
      toast.success('Added to shopping bag');
    } catch (err) {
      if(err.response?.status === 401) {
        toast.error('Please login to add to bag');
      } else {
        toast.error(err.response?.data?.message || 'Failed to add to bag');
      }
    }
  };

  if (loading || !product) {
    return (
      <div className="min-h-screen bg-transparent flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow w-full max-w-[1400px] mx-auto px-6 py-12 flex justify-center items-center">
           <div className="animate-pulse flex gap-12 w-full">
              <div className="w-1/2 h-[600px] bg-soft-taupe/20"></div>
              <div className="w-1/2 h-[400px] bg-soft-taupe/20"></div>
           </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow w-full max-w-[1400px] mx-auto px-6 py-8 md:py-12">
        
        {/* Breadcrumb */}
        <div className="flex items-center text-xs uppercase tracking-widest text-charcoal/50 mb-8 gap-2">
          <button onClick={() => navigate('/')} className="hover:text-sage-green transition-colors">Home</button>
          <ChevronRight size={12} />
          <button onClick={() => navigate('/shop')} className="hover:text-sage-green transition-colors">Shop</button>
          {product.categoryName && (
            <>
              <ChevronRight size={12} />
              <button onClick={() => navigate(`/shop`)} className="hover:text-sage-green transition-colors">{product.categoryName}</button>
            </>
          )}
          <ChevronRight size={12} />
          <span className="text-charcoal truncate max-w-[200px]">{product.name}</span>
        </div>

        {/* Product Section */}
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 mb-24">
          
          {/* Left: Image */}
          <div className="w-full md:w-1/2">
            <div 
              className={`relative bg-[#F8F8F8] aspect-[3/4] overflow-hidden cursor-zoom-in group`}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <motion.img 
                src={product.imageUrl || 'https://via.placeholder.com/600x800?text=No+Image'} 
                alt={product.name}
                className="w-full h-full object-cover"
                animate={{ scale: isZoomed ? 1.5 : 1 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">{product.name}</h1>
              <p className="text-xl text-charcoal/80 mb-8 font-light">${product.price.toFixed(2)}</p>

              {/* Stock Status */}
              <div className="mb-8">
                {product.stock > 0 ? (
                  <p className="text-xs uppercase tracking-widest text-sage-green font-semibold">
                    {product.stock < 5 ? `Low Stock - Only ${product.stock} left` : 'In Stock'}
                  </p>
                ) : (
                  <p className="text-xs uppercase tracking-widest text-red-500 font-semibold">Out of Stock</p>
                )}
              </div>

              <div className="text-charcoal/70 font-light leading-relaxed mb-12 text-sm max-w-lg">
                {product.description || "No description available for this exquisite piece."}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-6 max-w-sm">
                
                {/* Quantity */}
                <div className="flex items-center justify-between border border-charcoal/20 py-3 px-4">
                  <span className="text-xs uppercase tracking-widest text-charcoal/60">Quantity</span>
                  <div className="flex items-center gap-6">
                    <button onClick={() => handleQuantityChange(-1)} disabled={product.stock === 0} className="hover:text-sage-green transition-colors disabled:opacity-30"><Minus size={16} /></button>
                    <span className="text-sm font-medium">{product.stock > 0 ? quantity : 0}</span>
                    <button onClick={() => handleQuantityChange(1)} disabled={product.stock === 0} className="hover:text-sage-green transition-colors disabled:opacity-30"><Plus size={16} /></button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={addToCart}
                    disabled={product.stock === 0}
                    className="flex-grow bg-charcoal text-white py-4 text-sm uppercase tracking-widest hover:bg-sage-green transition-colors disabled:bg-charcoal/20 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                  >
                    <ShoppingBag size={16} />
                    Add to Bag
                  </button>
                  
                  <button 
                    onClick={toggleWishlist}
                    className={`px-5 border transition-colors flex justify-center items-center ${isWishlisted ? 'border-red-500 text-red-500 bg-red-50' : 'border-charcoal/20 text-charcoal hover:border-charcoal'}`}
                  >
                    <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-soft-taupe/30 pt-16">
            <h2 className="text-2xl font-serif text-charcoal mb-10 text-center">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {relatedProducts.map(relProduct => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default ProductDetail;
