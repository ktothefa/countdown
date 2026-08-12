import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Heart, Sparkles, Tv, ShieldCheck } from 'lucide-react';

export default function ComfortSection() {
  const cards = [
    {
      icon: <Moon className="w-8 h-8 text-[#7A3046]" />,
      title: "REST",
      emoji: "🌙",
      badge: "Priority #1",
      description: "Sleep in. Stay cozy. Ignore the world for a little while.",
      detail: "No alarm clocks, no rushed mornings. Just peaceful rest."
    },
    {
      icon: <Tv className="w-8 h-8 text-[#7A3046]" />,
      title: "COMFORT",
      emoji: "🫶",
      badge: "Zero Guilt Zone",
      description: "Warm blankets, your favorite shows, snacks, and absolutely zero guilt.",
      detail: "Binge whatever you like. The remote control is all yours."
    },
    {
      icon: <Heart className="w-8 h-8 text-[#7A3046] fill-[#7A3046]" />,
      title: "LOVE",
      emoji: "❤️",
      badge: "24/7 On Duty",
      description: "And a boyfriend who is officially on comfort-duty.",
      detail: "Anything you need — water, hugs, back rubs — I'm right here."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="comfort" className="py-24 px-4 relative z-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-[#7A3046] uppercase bg-[#F8D7DF]/60 px-3.5 py-1 rounded-full border border-[#EFA8B8]/30 inline-block mb-3"
        >
          A Gentle Reminder
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl text-[#241B1E] mb-4"
        >
          I Know It Hurts.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-sans text-lg sm:text-xl text-[#786A6F] font-light"
        >
          I know these days aren't exactly your favorite.
        </motion.p>
      </div>

      {/* 3 Glassmorphism Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
      >
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group border border-white/80"
          >
            {/* Top decorative gradient glow on card hover */}
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-gradient-to-br from-[#EFA8B8]/30 to-[#DCD6F7]/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

            <div>
              {/* Badge & Emoji */}
              <div className="flex items-center justify-between mb-6">
                <span className="w-14 h-14 rounded-2xl bg-[#FFF1E8] border border-[#EFA8B8]/40 flex items-center justify-center text-2xl shadow-xs group-hover:scale-110 transition-transform duration-300">
                  {card.emoji}
                </span>
                <span className="text-[11px] font-semibold tracking-wider text-[#7A3046] uppercase bg-white/80 px-3 py-1 rounded-full border border-[#EFA8B8]/30">
                  {card.badge}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif font-bold text-2xl text-[#241B1E] mb-3 group-hover:text-[#7A3046] transition-colors flex items-center gap-2">
                {card.title}
              </h3>

              {/* Core Description */}
              <p className="font-sans text-[#241B1E] font-medium text-base sm:text-lg leading-relaxed mb-4">
                “{card.description}”
              </p>
            </div>

            {/* Bottom detail text */}
            <div className="pt-4 border-t border-[#EFA8B8]/20 mt-4 flex items-center justify-between text-xs text-[#786A6F]">
              <span>{card.detail}</span>
              <Sparkles className="w-3.5 h-3.5 text-[#EFA8B8] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
