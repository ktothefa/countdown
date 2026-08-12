import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Flame, BatteryCharging, Zap, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ThreeDayTimeline() {
  const [selectedDay, setSelectedDay] = useState(3);

  const days = [
    {
      dayNumber: 3,
      title: "SURVIVAL MODE",
      subtitle: "Blanket. Snacks. Heating pad. Zero responsibilities.",
      emoji: "🧸",
      status: "Currently Here ❤️",
      color: "from-[#7A3046] to-[#943F59]",
      icon: <Flame className="w-6 h-6 text-[#7A3046]" />,
      tip: "Pro tip: Put your phone on 'Do Not Disturb' mode. Today is strictly for cozy hibernation."
    },
    {
      dayNumber: 2,
      title: "ALMOST THERE",
      subtitle: "Keep resting. We're getting closer.",
      emoji: "🔋",
      status: "Up Next",
      color: "from-[#943F59] to-[#EFA8B8]",
      icon: <BatteryCharging className="w-6 h-6 text-[#7A3046]" />,
      tip: "Energy levels recharging... Have some dark chocolate and tea!"
    },
    {
      dayNumber: 1,
      title: "FINAL BOSS",
      subtitle: "One more day, pretty girl. You've got this.",
      emoji: "⚡",
      status: "The Final Lap",
      color: "from-[#EFA8B8] to-[#C8B6E2]",
      icon: <Zap className="w-6 h-6 text-[#7A3046]" />,
      tip: "You survived 90% of the battle! Tomorrow is victory day."
    },
    {
      dayNumber: 0,
      title: "WE MADE IT 🎉",
      subtitle: "Welcome back to feeling like yourself.",
      emoji: "👑",
      status: "Victory!",
      color: "from-[#DCD6F7] to-[#F8D7DF]",
      isCelebration: true,
      icon: <Trophy className="w-6 h-6 text-[#7A3046]" />,
      tip: "Hooray! Pain-free days ahead. Time to celebrate with your favorite date!"
    }
  ];

  const triggerDay0Celebration = () => {
    try {
      // Celebration with stars & hearts only (NO flowers)
      const heartShape = confetti.shapeFromPath({
        path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
      });
      const starShape = confetti.shapeFromPath({
        path: 'M12 2l2.4 7.4h7.6l-6.2 4.5 2.4 7.4-6.2-4.5-6.2 4.5 2.4-7.4-6.2-4.5h7.6z'
      });

      confetti({
        shapes: [heartShape, starShape, 'circle'],
        particleCount: 70,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#7A3046', '#EFA8B8', '#F8D7DF', '#DCD6F7', '#FFD1DC']
      });
    } catch (e) {
      console.log('Day 0 confetti');
    }
  };

  return (
    <section id="timeline" className="py-24 px-4 relative z-10 max-w-5xl mx-auto">
      {/* Section Title */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-semibold tracking-widest text-[#7A3046] uppercase bg-[#FFF1E8] px-3.5 py-1 rounded-full border border-[#EFA8B8]/30 inline-block mb-3">
          Roadmap to Recovery
        </span>
        
        <h2 className="font-serif font-bold text-4xl sm:text-5xl text-[#241B1E] mb-4">
          YOUR 3-DAY JOURNEY
        </h2>

        <p className="font-sans text-base sm:text-lg text-[#786A6F] font-light">
          Step by step, day by day. We're ticking off the hours together.
        </p>
      </div>

      {/* Timeline Steps */}
      <div className="relative">
        {/* Vertical Connecting Line (Desktop & Mobile) */}
        <div className="absolute left-6 sm:left-1/2 top-10 bottom-10 w-1 bg-gradient-to-b from-[#7A3046] via-[#EFA8B8] to-[#DCD6F7] rounded-full -translate-x-1/2 opacity-40 pointer-events-none" />

        <div className="space-y-12 sm:space-y-16">
          {days.map((item, index) => {
            const isSelected = selectedDay === item.dayNumber;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.dayNumber}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                onClick={() => {
                  setSelectedDay(item.dayNumber);
                  if (item.isCelebration) triggerDay0Celebration();
                }}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                  isEven ? 'sm:flex-row-reverse' : ''
                } cursor-pointer group`}
              >
                {/* Center Node Indicator */}
                <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                  <motion.div 
                    whileHover={{ scale: 1.25 }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-lg shadow-lg border-2 border-white transition-all duration-300 ${
                      item.dayNumber === 3
                        ? 'bg-[#7A3046] text-white ring-4 ring-[#EFA8B8]/50 scale-110'
                        : item.isCelebration
                        ? 'bg-[#DCD6F7] text-[#7A3046] ring-4 ring-[#DCD6F7]/60'
                        : 'bg-white text-[#7A3046] hover:bg-[#F8D7DF]'
                    }`}
                  >
                    {item.dayNumber === 0 ? '🎉' : `D${item.dayNumber}`}
                  </motion.div>
                </div>

                {/* Content Card (Alternating left and right on desktop) */}
                <div className={`w-full sm:w-[calc(50%-2.5rem)] ml-14 sm:ml-0 ${
                  isEven ? 'sm:pr-4 sm:text-right' : 'sm:pl-4 sm:text-left'
                }`}>
                  <div className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border transition-all duration-300 ${
                    item.isCelebration
                      ? 'bg-gradient-to-br from-white/90 via-[#F8D7DF]/40 to-[#DCD6F7]/50 border-[#DCD6F7] shadow-xl'
                      : isSelected
                      ? 'border-[#7A3046]/40 shadow-xl bg-white/90'
                      : 'border-white/80'
                  }`}>
                    {/* Status Badge */}
                    <div className={`flex items-center gap-2 mb-3 ${
                      isEven ? 'sm:justify-end' : 'sm:justify-start'
                    }`}>
                      <span className={`text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full ${
                        item.dayNumber === 3
                          ? 'bg-[#7A3046] text-white'
                          : item.isCelebration
                          ? 'bg-[#7A3046] text-[#FFF8F6]'
                          : 'bg-[#FFF1E8] text-[#7A3046] border border-[#EFA8B8]/40'
                      }`}>
                        {item.status}
                      </span>
                      <span className="text-xl">{item.emoji}</span>
                    </div>

                    {/* Day Title */}
                    <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#241B1E] mb-2 flex items-center gap-2 group-hover:text-[#7A3046] transition-colors">
                      Day {item.dayNumber} — “{item.title}”
                    </h3>

                    {/* Subtitle */}
                    <p className="font-sans text-base text-[#241B1E] font-medium leading-relaxed mb-4">
                      “{item.subtitle}”
                    </p>

                    {/* Pro tip expansion */}
                    <div className="pt-3 border-t border-[#EFA8B8]/20 text-xs text-[#786A6F] flex items-center gap-2">
                      <Sparkles className="w-3.5 h-[#7A3046] shrink-0" />
                      <span>{item.tip}</span>
                    </div>

                    {item.isCelebration && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          triggerDay0Celebration();
                        }}
                        className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#7A3046] to-[#943F59] text-white font-semibold text-xs tracking-wider uppercase shadow-md hover:shadow-lg transition-all"
                      >
                        Trigger Day 0 Celebration ✨
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
