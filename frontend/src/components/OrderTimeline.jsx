import React from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, XCircle } from 'lucide-react';

const OrderTimeline = ({ status }) => {
  const isCancelled = status === 'CANCELLED' || status === 'FAILED';

  const stages = [
    { id: 'PENDING_PAYMENT', label: 'Pending', icon: Clock, threshold: 0 },
    { id: 'PLACED', label: 'Placed', icon: Package, threshold: 33 },
    { id: 'SHIPPED', label: 'Shipped', icon: Truck, threshold: 66 },
    { id: 'DELIVERED', label: 'Delivered', icon: CheckCircle, threshold: 100 }
  ];

  // Determine current progress
  let progress = 0;
  if (status === 'PLACED') progress = 33;
  if (status === 'SHIPPED') progress = 66;
  if (status === 'DELIVERED') progress = 100;

  // Estimate date logic (mock: +5 days from current date for simplicity)
  const estDate = new Date();
  estDate.setDate(estDate.getDate() + 5);

  if (isCancelled) {
    return (
      <div className="p-6 bg-red-50 border-t border-red-100 flex flex-col items-center justify-center">
        <XCircle className="text-red-500 mb-2" size={32} />
        <h4 className="font-serif text-lg text-red-800">Order Cancelled</h4>
        <p className="text-sm text-red-600/80 mt-1">This order was cancelled and will not be shipped.</p>
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-8 border-t border-soft-taupe/20 bg-surface/50">
      <div className="flex justify-between items-center mb-8 px-4">
        <h4 className="font-serif text-charcoal text-lg">Tracking Details</h4>
        <span className="text-xs uppercase tracking-widest text-charcoal/60 bg-soft-taupe/10 px-3 py-1 rounded-full border border-soft-taupe/20">
          Est. Delivery: {estDate.toLocaleDateString()}
        </span>
      </div>

      <div className="relative max-w-3xl mx-auto px-4">
        {/* Background Track */}
        <div className="absolute top-6 left-[10%] right-[10%] h-1 bg-soft-taupe/20 rounded-full" />
        
        {/* Animated Progress Bar */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute top-6 left-[10%] h-1 bg-sage-green rounded-full origin-left"
          style={{ maxWidth: '80%' }}
        />

        <div className="relative flex justify-between">
          {stages.map((stage, index) => {
            const isCompleted = progress >= stage.threshold;
            const isCurrent = progress === stage.threshold;
            
            return (
              <div key={stage.id} className="flex flex-col items-center relative z-10 w-24">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-surface shadow-sm transition-colors duration-500 ${
                    isCurrent ? 'bg-warm-beige text-charcoal ring-2 ring-sage-green/30 ring-offset-2' : 
                    isCompleted ? 'bg-sage-green text-white' : 'bg-surface text-charcoal/30 border-soft-taupe/20'
                  }`}
                >
                  <stage.icon size={20} className={isCurrent ? 'animate-pulse' : ''} />
                </motion.div>
                <div className="mt-4 text-center">
                  <p className={`text-xs uppercase tracking-widest transition-colors duration-500 ${
                    isCurrent ? 'font-bold text-charcoal' : 
                    isCompleted ? 'font-medium text-charcoal/80' : 'text-charcoal/40'
                  }`}>
                    {stage.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrderTimeline;
