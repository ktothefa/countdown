import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Moon, Sparkles, Cloud, ChevronDown } from 'lucide-react';

export default function Hero({ onExploreClick }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-24 pb-16 overflow-hidden text-center"
    >
      {/* Ambient background glowing orbs */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 sm:w-[550px] sm:h-[550px] bg-gradient-to-tr from-[#F8D7DF] via-[#EFA8B8]/30 to-[#DCD6F7]/40 rounded-full blur-3xl opacity-70 pointer-events-none animate-pulse-glow"
        style={{
          transform: `translate(calc(-50% + ${mousePos.x * 0.5}px), calc(-50% + ${mousePos.y * 0.5}px))`,
        }}
      />
      
      <div 
        className="absolute bottom-10 right-10 w-72 h-72 bg-gradient-to-br from-[#DCD6F7]/50 to-[#F8D7DF]/40 rounded-full blur-2xl opacity-60 pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)`,
        }}
      />

      {/* Floating Animated Graphics around heading (Moon, Stars, Clouds, Glowing Heart) */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Floating Icons Aura */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative inline-flex items-center justify-center mb-6"
        >
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#FFF1E8] text-[#7A3046] border border-[#EFA8B8]/40 shadow-xs flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#EFA8B8] animate-spin" style={{ animationDuration: '8s' }} />
            <span>Comfort Duty Mode Activated</span>
            <Sparkles className="w-3.5 h-3.5 text-[#EFA8B8]" />
          </span>

          {/* Floating Moon */}
          <motion.div
            animate={{ y: [-6, 6, -6], rotate: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute -top-10 -left-12 sm:-left-20 text-[#7A3046]/40 hidden sm:block"
          >
            <Moon className="w-8 h-8 fill-[#7A3046]/10 text-[#7A3046]" />
          </motion.div>

          {/* Floating Cloud */}
          <motion.div
            animate={{ y: [6, -6, 6], x: [-3, 3, -3] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute -top-8 -right-12 sm:-right-20 text-[#EFA8B8] hidden sm:block"
          >
            <Cloud className="w-9 h-9 fill-[#FFF1E8] text-[#EFA8B8]" />
          </motion.div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#241B1E] leading-[1.1] mb-6"
        >
          Just <span className="gradient-text-pink relative inline-block">
            3 More Days
            <motion.span 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="absolute -top-4 -right-6 text-2xl text-[#EFA8B8] hidden sm:inline-block"
            >
              ✨
            </motion.span>
          </span>, Baby.
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-lg sm:text-2xl text-[#786A6F] font-light max-w-2xl leading-relaxed mb-10"
        >
          Until then, let me take care of the little things.
        </motion.p>

        {/* ELEGANT INTERACTIVE COUNTDOWN CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full max-w-lg glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-white/80 shadow-xl"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#F8D7DF]/40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-xs font-semibold tracking-widest text-[#786A6F] uppercase mb-2">
              Countdown to Feeling Amazing
            </span>

            {/* Glowing Huge Animated Number 3 */}
            <div className="my-2 relative flex items-center justify-center">
              <motion.span 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="font-serif text-7xl sm:text-9xl font-bold gradient-text-pink drop-shadow-sm select-none"
              >
                3
              </motion.span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-24 h-24 sm:w-32 sm:h-32 bg-[#EFA8B8]/20 rounded-full blur-xl animate-pulse" />
              </div>
            </div>

            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#7A3046] tracking-wide uppercase mb-3">
              DAYS LEFT
            </h2>

            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#EFA8B8] to-transparent mb-4" />

            <p className="font-sans text-sm sm:text-base text-[#241B1E] font-medium leading-snug">
              “Your only job right now is to rest. I’ve got you. ❤️”
            </p>

            {/* Pulsing Animated Heart */}
            <motion.div
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="mt-5 text-[#7A3046]"
            >
              <Heart className="w-6 h-6 fill-[#7A3046] text-[#7A3046] filter drop-shadow-sm" />
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          onClick={() => {
            const el = document.getElementById('comfort');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-12 group flex flex-col items-center text-xs font-medium text-[#786A6F] hover:text-[#7A3046] transition-colors focus:outline-none"
        >
          <span className="mb-2 tracking-wide">Scroll down for comfort</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="w-8 h-8 rounded-full bg-white/70 flex items-center justify-center border border-[#EFA8B8]/30 group-hover:border-[#EFA8B8]"
          >
            <ChevronDown className="w-4 h-4 text-[#7A3046]" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
