import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Heart, ShieldAlert, Coffee, Smile, MessageSquareHeart, Sparkles } from 'lucide-react';

export default function RulesSection() {
  const [acceptedRules, setAcceptedRules] = useState({});

  const rules = [
    {
      id: 1,
      number: 'Rule #1',
      title: 'Rest without feeling guilty.',
      icon: <Coffee className="w-6 h-6 text-[#7A3046]" />,
      detail: 'No productivity expectations today.'
    },
    {
      id: 2,
      number: 'Rule #2',
      title: 'Eat the snack.',
      icon: <Sparkles className="w-6 h-6 text-[#7A3046]" />,
      detail: 'Calories during cramp days don\'t count.'
    },
    {
      id: 3,
      number: 'Rule #3',
      title: 'Ignore unnecessary people.',
      icon: <ShieldAlert className="w-6 h-6 text-[#7A3046]" />,
      detail: 'Mute chats. Today is for peace.'
    },
    {
      id: 4,
      number: 'Rule #4',
      title: 'Complain to me whenever necessary. 😂',
      icon: <MessageSquareHeart className="w-6 h-6 text-[#7A3046]" />,
      detail: 'My ear is open 24/7 for ranting.'
    },
    {
      id: 5,
      number: 'Rule #5',
      title: 'Accept unlimited affection.',
      icon: <Heart className="w-6 h-6 text-[#7A3046] fill-[#7A3046]" />,
      detail: 'No backing away from hugs.'
    },
    {
      id: 6,
      number: 'Rule #6',
      title: 'Do absolutely nothing if that\'s what you need.',
      icon: <Smile className="w-6 h-6 text-[#7A3046]" />,
      detail: 'Doing nothing is 100% productive today.'
    }
  ];

  const toggleRule = (id) => {
    setAcceptedRules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-20 px-4 relative z-10 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-semibold tracking-widest text-[#7A3046] uppercase bg-[#FFF1E8] px-3.5 py-1 rounded-full border border-[#EFA8B8]/30 inline-block mb-3">
          No Pressure Policy
        </span>

        <h2 className="font-serif font-bold text-4xl sm:text-5xl text-[#241B1E] mb-3">
          Today's Rules
        </h2>

        <p className="font-sans text-base text-[#786A6F] font-light">
          Tap any rule to officially sign and accept it into law!
        </p>
      </div>

      {/* Grid of 6 Interactive Rule Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rules.map((rule) => {
          const isAccepted = acceptedRules[rule.id];
          return (
            <motion.div
              key={rule.id}
              whileHover={{ y: -6, scale: 1.02, rotateZ: 0.5 }}
              onClick={() => toggleRule(rule.id)}
              className={`glass-card glass-card-hover rounded-3xl p-7 border cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                isAccepted
                  ? 'bg-white/95 border-[#7A3046] shadow-lg shadow-[#7A3046]/10'
                  : 'border-white/80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7A3046] bg-[#F8D7DF]/60 px-3 py-1 rounded-full border border-[#EFA8B8]/30">
                    {rule.number}
                  </span>
                  <div className="p-2 bg-[#FFF1E8] rounded-xl border border-[#EFA8B8]/30">
                    {rule.icon}
                  </div>
                </div>

                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#241B1E] mb-2 leading-snug">
                  {rule.title}
                </h3>

                <p className="font-sans text-xs text-[#786A6F] mb-6">
                  {rule.detail}
                </p>
              </div>

              {/* Accept Stamp Button */}
              <div className="pt-4 border-t border-[#EFA8B8]/20 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#7A3046]">
                  {isAccepted ? 'Status: Accepted ❤️' : 'Tap to agree'}
                </span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                  isAccepted ? 'bg-[#7A3046] text-white' : 'bg-[#F8D7DF]/40 text-[#7A3046]'
                }`}>
                  <Check className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
