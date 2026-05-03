import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';
import { useEffect, useState } from 'react';

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-coffee-50 dark:bg-[#1f1614] flex flex-col items-center justify-center"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0] 
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="bg-coffee-600 p-6 rounded-3xl text-white shadow-2xl mb-8 relative"
      >
        {/* Steam animations */}
        <motion.div
          animate={{ y: [-10, -30], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          className="absolute -top-6 left-1/4 w-2 h-6 bg-coffee-300 rounded-full blur-sm"
        />
        <motion.div
          animate={{ y: [-10, -35], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          className="absolute -top-8 left-2/4 w-2 h-8 bg-coffee-300 rounded-full blur-sm"
        />
        <motion.div
          animate={{ y: [-10, -25], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
          className="absolute -top-5 left-3/4 w-2 h-5 bg-coffee-300 rounded-full blur-sm"
        />
        <Coffee size={64} />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-2xl font-bold text-coffee-900 dark:text-white tracking-widest"
      >
        BREW <span className="text-coffee-500">&</span> BITE
      </motion.div>
      
      <div className="mt-8 w-48 h-1 bg-coffee-200 dark:bg-coffee-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          className="h-full bg-coffee-600 dark:bg-coffee-500 rounded-full"
        />
      </div>
    </motion.div>
  );
};

export default Preloader;
