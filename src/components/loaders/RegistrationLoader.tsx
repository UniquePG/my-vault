'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';

export default function RegisterLoader() {
  // ⛔ Disable page scrolling when loader is visible
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto'; // restore scroll on unmount
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/20 backdrop-blur-sm">
      {/* Spinning lock icon */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
        className="p-4 bg-gray-800 rounded-full"
      >
        <Lock className="h-12 w-12 text-indigo-500" />
      </motion.div>

      {/* Header */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-white text-xl font-semibold mt-6 text-center px-4"
      >
        Setting up your secure vault...
      </motion.h2>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ delay: 1, duration: 3, repeat: Infinity }}
        className="text-gray-300 mt-3 text-sm text-center px-6 max-w-sm"
      >
       {` We’re encrypting your data and generating a digital fortress to protect your passwords.`}
      </motion.p>

      {/* Progress line */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 4 }}
        className="h-1 mt-8 bg-indigo-500 rounded-full w-full max-w-xs"
      ></motion.div>

      {/* Sparkles */}
      <motion.div
        className="mt-6"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <Sparkles className="h-6 w-6 text-indigo-400 animate-pulse" />
      </motion.div>
    </div>
  );
}
