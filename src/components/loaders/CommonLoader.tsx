'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { KeyRound } from 'lucide-react';

export default function CommonLoader() {
  // Disable scrolling when loader is active
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Animated rotating key icon */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="p-4 rounded-full bg-gray-800 shadow-lg"
        >
          <KeyRound className="h-10 w-10 text-indigo-500" />
        </motion.div>

        {/* Loading message */}
        <motion.span
          className="text-white text-sm mt-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          Loading My Vault securely...
        </motion.span>

        {/* Decorative pulse bar */}
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
          className="h-1 bg-indigo-500 rounded-full mt-6 w-full max-w-xs"
        />
      </motion.div>
    </div>
  );
}
