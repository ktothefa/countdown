import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Sparkles, Crown } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function EasterEggModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const triggerSparkles = () => {
    try {
      confetti({
        particleCount: 40,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#7A3046', '#EFA8B8', '#F8D7DF', '#DCD6F7']
      });
    } catch (e) {}
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md bg-[#FFF1E8] rounded-3xl p-8 border-2 border-[#EFA8B8] shadow-2xl text-center overflow-hidden"
        >
          {/* Background sparkle blur */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#EFA8B8]/40 rounded-full blur-xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-[#786A6F] hover:text-[#7A3046] hover:bg-[#F8D7DF]/40 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center">
            {/* Crown/Heart Icon */}
            <motion.div
              animate={{ rotate: [-5, 5, -5], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#7A3046] to-[#EFA8B8] flex items-center justify-center text-white shadow-lg mb-4"
            >
              <Crown className="w-8 h-8 text-[#FFF8F6]" />
            </motion.div>

            <span className="text-xs font-bold uppercase tracking-widest text-[#7A3046] bg-[#F8D7DF]/60 px-3 py-1 rounded-full border border-[#EFA8B8]/30 mb-2">
              Secret Easter Egg Unlocked 🎉
            </span>

            <h3 className="font-serif font-bold text-4xl text-[#7A3046] mb-3">
              “Psst…”
            </h3>

            <div className="w-12 h-0.5 bg-[#EFA8B8]/40 mb-4" />

            <p className="font-sans text-xl sm:text-2xl text-[#241B1E] font-semibold leading-relaxed mb-6">
              “You're still the prettiest girl I know. Don't argue with me. ❤️”
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                triggerSparkles();
              }}
              className="px-6 py-2.5 rounded-full bg-[#7A3046] text-white text-xs font-bold tracking-wider uppercase shadow-md hover:bg-[#943F59] transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>I Accept This Compliment</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
