import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Sparkles, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ComfortCarousel() {
  const scrollRef = useRef(null);
  const [redeemed, setRedeemed] = useState({});

  const gifts = [
    {
      id: 'drink',
      emoji: '☕',
      title: 'Your Favorite Drink',
      subtitle: 'Something warm and comforting.',
      tag: 'Warmth'
    },
    {
      id: 'snack',
      emoji: '🍫',
      title: 'Your Favorite Snack',
      subtitle: 'Because snacks are basically emotional support.',
      tag: 'Delicious'
    },
    {
      id: 'hug',
      emoji: '🧸',
      title: 'A Giant Hug',
      subtitle: 'The kind where you don\'t have to say anything.',
      tag: 'Cozy'
    },
    {
      id: 'music',
      emoji: '🎧',
      title: 'John Legend — Best You Ever Had',
      subtitle: 'Playing our song on loop while you get cozy in bed.',
      tag: 'Our Song 🎵'
    },
    {
      id: 'bed',
      emoji: '🛏️',
      title: 'The Comfiest Bed',
      subtitle: 'No getting up. No responsibilities.',
      tag: '100% Rest'
    },
    {
      id: 'massage',
      emoji: '💆',
      title: 'A Relaxing Massage',
      subtitle: 'If I were there, you\'d be getting one.',
      tag: 'Spoiled'
    },
    {
      id: 'affection',
      emoji: '❤️',
      title: 'Unlimited Affection',
      subtitle: 'This one comes with no expiration date.',
      tag: 'Forever'
    }
  ];

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleRedeem = (id) => {
    setRedeemed(prev => ({ ...prev, [id]: true }));
    try {
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#7A3046', '#EFA8B8', '#F8D7DF']
      });
    } catch (e) {}
  };

  return (
    <section className="py-20 px-4 relative z-10 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 max-w-6xl mx-auto">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#7A3046] uppercase bg-[#FFF1E8] px-3.5 py-1 rounded-full border border-[#EFA8B8]/30 inline-block mb-3">
            Digital Care Package
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-5xl text-[#241B1E] leading-tight">
            THINGS I WISH I COULD GIVE YOU RIGHT NOW
          </h2>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <button
            onClick={() => handleScroll('left')}
            aria-label="Scroll left"
            className="w-12 h-12 rounded-full glass-card hover:bg-white flex items-center justify-center text-[#7A3046] border border-[#EFA8B8]/40 shadow-xs hover:scale-105 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            aria-label="Scroll right"
            className="w-12 h-12 rounded-full glass-card hover:bg-white flex items-center justify-center text-[#7A3046] border border-[#EFA8B8]/40 shadow-xs hover:scale-105 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Swipeable Track */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 pt-4 snap-x snap-mandatory scrollbar-none max-w-6xl mx-auto px-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {gifts.map((gift) => {
          const isRedeemed = redeemed[gift.id];
          return (
            <motion.div
              key={gift.id}
              whileHover={{ y: -8, rotateY: 3 }}
              className="snap-start shrink-0 w-80 sm:w-88 glass-card glass-card-hover rounded-3xl p-7 border border-white/90 flex flex-col justify-between relative overflow-hidden group shadow-md"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#EFA8B8]/20 to-transparent rounded-full blur-lg pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl p-3 bg-[#FFF1E8] rounded-2xl border border-[#EFA8B8]/30 shadow-xs group-hover:scale-110 transition-transform">
                    {gift.emoji}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A3046] bg-[#F8D7DF]/50 px-3 py-1 rounded-full border border-[#EFA8B8]/30">
                    {gift.tag}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-2xl text-[#241B1E] mb-2 group-hover:text-[#7A3046] transition-colors">
                  {gift.title}
                </h3>

                <p className="font-sans text-base text-[#241B1E] font-medium leading-relaxed mb-6">
                  “{gift.subtitle}”
                </p>
              </div>

              {/* Action voucher button */}
              <button
                onClick={() => handleRedeem(gift.id)}
                className={`w-full py-3 rounded-2xl font-sans text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                  isRedeemed
                    ? 'bg-[#7A3046] text-white cursor-default'
                    : 'bg-white text-[#7A3046] border border-[#EFA8B8]/60 hover:bg-[#7A3046] hover:text-white shadow-xs'
                }`}
              >
                {isRedeemed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Voucher Claimed ❤️</span>
                  </>
                ) : (
                  <>
                    <Heart className="w-3.5 h-3.5 fill-[#7A3046] group-hover:fill-white" />
                    <span>Claim Virtual Gift</span>
                  </>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
