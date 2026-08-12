import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Feather } from 'lucide-react';

export default function LoveLetter() {
  return (
    <section className="py-24 px-4 relative z-10 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs font-semibold tracking-widest text-[#7A3046] uppercase bg-[#F8D7DF]/60 px-3.5 py-1 rounded-full border border-[#EFA8B8]/30 inline-block mb-3">
          Personal Message
        </span>

        <h2 className="font-serif font-bold text-4xl sm:text-5xl text-[#241B1E] flex items-center justify-center gap-3">
          <Feather className="w-8 h-8 text-[#7A3046] stroke-[1.5]" />
          <span>A Little Note For You</span>
        </h2>
      </div>

      {/* Handwritten Digital Letter Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#FFF1E8] rounded-3xl p-8 sm:p-14 relative shadow-2xl border border-[#EFA8B8]/40 text-[#241B1E] overflow-hidden"
      >
        {/* Subtle Paper Lines Background */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #7A3046 28px)',
            backgroundPosition: '0 40px'
          }}
        />

        {/* Top Wax Seal Element */}
        <div className="flex justify-between items-center mb-8 relative z-10 border-b border-[#7A3046]/15 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#7A3046] to-[#943F59] text-white flex items-center justify-center shadow-md border-2 border-white">
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <div>
              <p className="text-xs uppercase font-bold tracking-widest text-[#7A3046]">
                From Your Boyfriend
              </p>
              <p className="font-handwriting text-lg text-[#786A6F]">
                To the love of my life
              </p>
            </div>
          </div>

          <span className="font-handwriting text-2xl text-[#7A3046] font-bold hidden sm:inline-block">
            Sealed with Love ❤️
          </span>
        </div>

        {/* Letter Body Text */}
        <div className="relative z-10 font-sans text-base sm:text-xl text-[#241B1E] leading-relaxed space-y-6 font-normal">
          <p>
            I know these days can be uncomfortable, exhausting, and honestly just annoying.
          </p>

          <p>
            I wish I could take the pain away for you, but since I can't, I'll do the next best thing remind you that you don't have to go through it alone.
          </p>

          <p className="bg-[#F8D7DF]/40 p-4 rounded-2xl border border-[#EFA8B8]/30 font-medium">
            Rest as much as you need. Eat whatever makes you happy. Complain as much as you want. Be dramatic if you feel like it. 😂Like yesterday when you want to kill me for not replying
          </p>

          <p>
            And remember, even on the days when you don't feel your best, you're still my favorite person.
          </p>

          <div className="pt-6 border-t border-[#7A3046]/15 flex flex-col items-start gap-2">
            <p className="font-serif font-bold text-2xl sm:text-3xl text-[#7A3046]">
              Three more days, baby.
            </p>
            <p className="font-serif font-bold text-xl sm:text-2xl text-[#241B1E]">
              You've got this.
            </p>
            <p className="font-handwriting font-bold text-3xl sm:text-4xl text-[#7A3046] mt-2">
              And I've got you. ❤️
            </p>
          </div>
        </div>

        {/* Decorative corner sparkles */}
        <Sparkles className="absolute bottom-6 right-6 w-8 h-8 text-[#EFA8B8] opacity-60" />
      </motion.div>
    </section>
  );
}
