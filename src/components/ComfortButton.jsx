import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ComfortButton() {
  const messages = [
    "Come here. You deserve the biggest hug.",
    "You don't have to be strong today.",
    "Drink some water, get cozy, and let yourself rest.",
    "If I could take the cramps away, I would.",
    "You're still beautiful, even on the uncomfortable days.",
    "Consider this your official permission to do absolutely nothing.",
    "I'm right here. You don't have to deal with everything alone.",
    "You are doing so great, pretty girl. Just hang in there.",
    "Close your eyes for 5 minutes. I'm holding your hand virtually.",
    "Zero guilt. Unlimited snacks. That's the law today. ❤️"
  ];

  const [currentMessage, setCurrentMessage] = useState(null);
  const [hapticTrigger, setHapticTrigger] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleComfortClick = () => {
    // 1. Visual Haptic Screen Pulse
    setHapticTrigger(true);
    setTimeout(() => setHapticTrigger(false), 300);

    // 2. Select next random message (avoid exact repeating consecutive)
    let nextIdx = Math.floor(Math.random() * messages.length);
    if (currentMessage && messages[nextIdx] === currentMessage) {
      nextIdx = (nextIdx + 1) % messages.length;
    }
    setCurrentMessage(messages[nextIdx]);
    setClickCount(prev => prev + 1);

    // 3. Heart & Sparkle Particle Burst
    try {
      const scalar = 1.2;
      const heartShapes = confetti.shapeFromPath({
        path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
      });

      confetti({
        shapes: [heartShapes, 'circle'],
        scalar,
        particleCount: 35,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#7A3046', '#EFA8B8', '#F8D7DF', '#DCD6F7', '#FFF1E8']
      });
    } catch (e) {
      console.log('Confetti burst fallback');
    }
  };

  return (
    <div className={`py-12 px-4 text-center transition-transform duration-200 ${hapticTrigger ? 'scale-[0.98]' : 'scale-100'}`}>
      <div className="max-w-xl mx-auto flex flex-col items-center">
        {/* Helper tagline */}
        <p className="text-xs font-semibold uppercase tracking-widest text-[#786A6F] mb-4 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#EFA8B8]" />
          Instant Instant Comfort Generator
          <Sparkles className="w-3.5 h-3.5 text-[#EFA8B8]" />
        </p>

        {/* Large Premium Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleComfortClick}
          className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-5 rounded-full text-lg sm:text-xl font-bold font-serif text-[#FFF8F6] bg-gradient-to-r from-[#7A3046] via-[#943F59] to-[#7A3046] shadow-xl shadow-[#7A3046]/30 hover:shadow-2xl hover:shadow-[#7A3046]/50 transition-all duration-300 border border-[#EFA8B8]/40 overflow-hidden cursor-pointer"
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          
          <Heart className="w-6 h-6 fill-[#FFF8F6] text-[#FFF8F6] animate-pulse group-hover:scale-125 transition-transform duration-300" />
          <span>I Need Some Love</span>
          <Heart className="w-6 h-6 fill-[#FFF8F6] text-[#FFF8F6] animate-pulse group-hover:scale-125 transition-transform duration-300" />
        </motion.button>

        {/* Click counter tag */}
        {clickCount > 0 && (
          <span className="mt-3 text-xs text-[#786A6F] font-medium">
            Virtual hugs received: <span className="font-bold text-[#7A3046]">{clickCount}</span> ❤️
          </span>
        )}

        {/* Animated Message Display Card */}
        <AnimatePresence mode="wait">
          {currentMessage && (
            <motion.div
              key={currentMessage}
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 w-full glass-card rounded-3xl p-6 sm:p-8 relative border border-[#EFA8B8]/50 shadow-2xl bg-white/90"
            >
              <button
                onClick={() => setCurrentMessage(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-[#786A6F] hover:text-[#7A3046] hover:bg-[#F8D7DF]/40 transition-colors"
                aria-label="Close message"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#FFF1E8] flex items-center justify-center mb-3 text-[#7A3046] shadow-xs">
                  <Heart className="w-5 h-5 fill-[#7A3046]" />
                </div>

                <p className="font-serif text-xl sm:text-2xl font-bold text-[#7A3046] leading-relaxed mb-4">
                  “{currentMessage}”
                </p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleComfortClick}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A3046] hover:text-[#241B1E] bg-[#F8D7DF]/50 px-3.5 py-1.5 rounded-full hover:bg-[#F8D7DF] transition-colors"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Give me another one</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
