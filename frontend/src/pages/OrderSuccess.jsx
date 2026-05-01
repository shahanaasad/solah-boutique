import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const orderId = location.state?.orderId;
  const amount = location.state?.amount;
  const date = new Date().toLocaleDateString();

  useEffect(() => {
    // If someone manually navigates to /order-success without state, redirect to home
    if (!orderId) {
      navigate('/');
    }
  }, [orderId, navigate]);

  if (!orderId) return null;

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow w-full flex items-center justify-center px-6 py-12 md:py-20">
        <motion.div 
          className="bg-surface p-10 md:p-16 border border-soft-taupe/20 max-w-lg w-full text-center"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
            className="flex justify-center mb-8 text-sage-green"
          >
            <CheckCircle size={64} strokeWidth={1.5} />
          </motion.div>
          
          <h1 className="text-3xl md:text-4xl font-serif text-charcoal mb-4">Your order has been placed</h1>
          <p className="text-charcoal/60 font-light mb-10 text-sm">Thank you for shopping with Solah Boutique. We'll send you an email confirmation shortly.</p>

          <div className="bg-transparent p-6 border border-soft-taupe/10 mb-10 text-left">
            <div className="flex justify-between mb-4">
              <span className="text-xs uppercase tracking-widest text-charcoal/50">Order Number</span>
              <span className="text-sm font-medium">#{orderId}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-xs uppercase tracking-widest text-charcoal/50">Date</span>
              <span className="text-sm font-medium">{date}</span>
            </div>
            <div className="flex justify-between border-t border-soft-taupe/20 pt-4">
              <span className="text-xs uppercase tracking-widest text-charcoal/50">Total Paid</span>
              <span className="text-sm font-medium">${amount?.toFixed(2)}</span>
            </div>
          </div>

          <button 
            onClick={() => navigate('/shop')}
            className="w-full bg-charcoal text-white py-4 text-sm uppercase tracking-widest hover:bg-sage-green transition-colors"
          >
            Continue Shopping
          </button>
        </motion.div>
      </main>
    </div>
  );
};

export default OrderSuccess;
