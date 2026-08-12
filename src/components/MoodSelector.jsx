import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, CheckCircle2 } from 'lucide-react';

export default function MoodSelector() {
  const moods = [
    {
      id: 'crampy',
      emoji: '🥺',
      label: 'Crampy',
      response: 'Come here. No responsibilities today. Just rest and let yourself be taken care of.',
      ambientGlow: 'from-[#EFA8B8]/40 via-[#F8D7DF]/30 to-transparent',
      accentColor: '#7A3046'
    },
    {
      id: 'sleepy',
      emoji: '😴',
      label: 'Sleepy',
      response: 'Then sleep, princess. The world can wait.',
      ambientGlow: 'from-[#DCD6F7]/50 via-[#F8D7DF]/30 to-transparent',
      accentColor: '#4A3E65'
    },
    {
      id: 'irritated',
      emoji: '😤',
      label: 'Irritated',
      response: 'You\'re allowed to be annoyed. I still love you. 😭❤️',
      ambientGlow: 'from-[#943F59]/30 via-[#F8D7DF]/40 to-transparent',
      accentColor: '#7A3046'
    },
    {
      id: 'emotional',
      emoji: '🥹',
      label: 'Emotional',
      response: 'It\'s okay to feel everything. You don\'t have to hide it from me.',
      ambientGlow: 'from-[#F8D7DF]/60 via-[#DCD6F7]/30 to-transparent',
      accentColor: '#7A3046'
    },
    {
      id: 'cozy',
      emoji: '😌',
      label: 'Cozy',
      response: 'Perfect. Stay exactly where you are. Blanket mode activated.',
      ambientGlow: 'from-[#FFF1E8]/80 via-[#F8D7DF]/30 to-transparent',
      accentColor: '#8C5261'
    },
    {
      id: 'loved',
      emoji: '❤️',
      label: 'Loved',
      response: 'Good. Because you are. Very, very much.',
      ambientGlow: 'from-[#7A3046]/30 via-[#EFA8B8]/40 to-transparent',
      accentColor: '#7A3046'
    }
  ];

  const [selectedMood, setSelectedMood] = useState(moods[0]);

  return (
    <section id="mood" className="py-24 px-4 relative z-10 max-w-5xl mx-auto">
      {/* Background Glow corresponding to selected mood */}
      <div 
        className={`absolute inset-0 bg-gradient-to-b ${selectedMood.ambientGlow} rounded-3xl blur-3xl opacity-60 transition-all duration-700 pointer-events-none`} 
      />

      <div className="relative z-10 text-center">
        {/* Badge */}
        <span className="text-xs font-semibold tracking-widest text-[#7A3046] uppercase bg-[#FFF1E8] px-3.5 py-1 rounded-full border border-[#EFA8B8]/30 inline-block mb-3">
          Interactive Check-in
        </span>

        {/* Heading */}
        <h2 className="font-serif font-bold text-4xl sm:text-5xl text-[#241B1E] mb-4">
          How Are You Feeling Right Now?
        </h2>

        <p className="font-sans text-base sm:text-lg text-[#786A6F] font-light max-w-xl mx-auto mb-10">
          Tap any mood below to receive your personalized comfort note.
        </p>

        {/* Mood Buttons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 mb-10 max-w-4xl mx-auto">
          {moods.map((m) => {
            const isSelected = selectedMood.id === m.id;
            return (
              <motion.button
                key={m.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedMood(m)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 border cursor-pointer ${
                  isSelected
                    ? 'bg-[#7A3046] text-white border-[#7A3046] shadow-lg shadow-[#7A3046]/25 scale-105'
                    : 'glass-card text-[#241B1E] hover:bg-white/90 border-white/80'
                }`}
              >
                <span className="text-3xl sm:text-4xl mb-2">{m.emoji}</span>
                <span className={`text-xs font-bold tracking-wide ${isSelected ? 'text-white' : 'text-[#241B1E]'}`}>
                  {m.label}
                </span>
                {isSelected && (
                  <motion.div
                    layoutId="activeMoodIndicator"
                    className="w-1.5 h-1.5 rounded-full bg-[#F8D7DF] mt-1.5"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Personalized Response Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMood.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto glass-card rounded-3xl p-8 border border-white/90 shadow-2xl relative overflow-hidden bg-white/90"
          >
            <div className="flex flex-col items-center text-center">
              <span className="text-5xl mb-4 animate-bounce" style={{ animationDuration: '3s' }}>
                {selectedMood.emoji}
              </span>

              <span className="text-xs font-bold tracking-widest text-[#7A3046] uppercase mb-2">
                Response for feeling {selectedMood.label}
              </span>

              <p className="font-serif font-bold text-2xl sm:text-3xl text-[#7A3046] leading-relaxed mb-4 max-w-xl">
                “{selectedMood.response}”
              </p>

              <div className="w-12 h-0.5 bg-[#EFA8B8]/40 mb-4" />

              <p className="font-sans text-xs text-[#786A6F] font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#7A3046]" />
                Your boyfriend understands completely and is sending extra hugs.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
