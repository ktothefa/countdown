import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FinalMessage() {
  const [loveSentCount, setLoveSentCount] = useState(0);

  const lines = [
    "Rest.",
    "Breathe.",
    "Be gentle with yourself.",
    "Let yourself be loved."
  ];

  const handleSendLoveBack = () => {
    setLoveSentCount(prev => prev + 1);
    try {
      const heartShape = confetti.shapeFromPath({
        path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
      });
      confetti({
        shapes: [heartShape],
        particleCount: 50,
        spread: 90,
        origin: { y: 0.7 },
        colors: ['#F8D7DF', '#EFA8B8', '#FFF1E8', '#FFD1DC']
      });
    } catch (e) {}
  };

  return (
    <section className="relative min-h-screen py-28 px-4 flex flex-col justify-center items-center text-center bg-gradient-to-b from-[#241B1E] via-[#361825] to-[#1C0D14] text-[#FFF8F6] overflow-hidden">
      {/* Background glowing particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#EFA8B8]/15 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#DCD6F7]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {/* Intro Tag */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold tracking-widest text-[#F8D7DF] uppercase bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15 mb-8"
        >
          Always & Forever
        </motion.span>

        {/* Header line */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-serif font-bold text-3xl sm:text-5xl text-[#F8D7DF] mb-10 tracking-wide"
        >
          “Until Then…”
        </motion.h2>

        {/* Sequential Lines */}
        <div className="space-y-4 mb-16 max-w-lg">
          {lines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 + idx * 0.25 }}
              className="font-serif text-2xl sm:text-4xl text-[#FFF8F6]/90 font-light italic"
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#EFA8B8] to-transparent mb-12"
        />

        {/* Grand Finale Reveal: "I Love You. ❤️" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card-dark rounded-3xl p-8 sm:p-14 border border-[#F8D7DF]/20 shadow-2xl relative w-full max-w-xl flex flex-col items-center"
        >
          <motion.div
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="mb-4 text-[#EFA8B8]"
          >
            <Heart className="w-12 h-12 fill-[#EFA8B8] text-[#EFA8B8] filter drop-shadow-md" />
          </motion.div>

          <h1 className="font-serif font-bold text-5xl sm:text-7xl text-[#FFF8F6] tracking-tight mb-4 gradient-text-gold">
            I Love You. ❤️
          </h1>

          <p className="font-sans text-lg sm:text-xl text-[#F8D7DF] font-medium mb-2">
            See you on the other side of Day 0.
          </p>

          <p className="font-sans text-sm text-[#FFF8F6]/70 italic mb-8">
            “Until then, I'm on comfort-duty.”
          </p>

          {/* Interactive Send Love Back Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendLoveBack}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EFA8B8] text-[#241B1E] hover:bg-[#F8D7DF] shadow-lg transition-all duration-300 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send Love Back to Boyfriend</span>
          </motion.button>

          {loveSentCount > 0 && (
            <span className="mt-3 text-xs text-[#F8D7DF]/80">
              Love sent back: {loveSentCount} time{loveSentCount > 1 ? 's' : ''}! ❤️
            </span>
          )}
        </motion.div>
      </div>

      {/* Footer copyright note */}
      <div className="mt-20 text-xs text-[#FFF8F6]/40 font-sans flex items-center gap-2">
        <span>Handcrafted with all my love for you</span>
        <span>•</span>
        <span>Three More Days</span>
      </div>
    </section>
  );
}
