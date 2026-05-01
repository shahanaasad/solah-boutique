import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../components/Logo';

const Splash = ({ children }) => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Check if splash has been shown
    const hasVisited = localStorage.getItem('hasVisitedSolah');
    if (hasVisited) {
      setShowSplash(false);
      return;
    }

    // Set timeout to hide splash and mark as visited
    const timer = setTimeout(() => {
      setShowSplash(false);
      localStorage.setItem('hasVisitedSolah', 'true');
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-beige"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1, ease: 'easeInOut' } }}
          >
            <motion.div
              className="flex flex-col items-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            >
              <Logo variant="splash" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showSplash ? 0 : 1 }}
        transition={{ duration: 1, delay: showSplash ? 0.5 : 0 }}
      >
        {!showSplash && children}
      </motion.div>
    </>
  );
};

export default Splash;
