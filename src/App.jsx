import React, { useState } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ComfortSection from './components/ComfortSection';
import ComfortButton from './components/ComfortButton';
import ThreeDayTimeline from './components/ThreeDayTimeline';
import MoodSelector from './components/MoodSelector';
import ComfortCarousel from './components/ComfortCarousel';
import LoveLetter from './components/LoveLetter';
import RulesSection from './components/RulesSection';
import FinalMessage from './components/FinalMessage';
import EasterEggModal from './components/EasterEggModal';
import { Heart, Sparkles } from 'lucide-react';

export default function App() {
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFF8F6] text-[#241B1E] relative selection:bg-[#F8D7DF] selection:text-[#7A3046]">
      {/* Background Interactive Particle Canvas */}
      <ParticleCanvas theme="light" />

      {/* Floating Glassmorphism Navbar */}
      <Navbar onOpenEasterEgg={() => setIsEasterEggOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* HERO SECTION */}
        <Hero />

        {/* SECTION — "I KNOW IT HURTS" */}
        <ComfortSection />

        {/* INTERACTIVE COMFORT BUTTON */}
        <ComfortButton />

        {/* SECTION — "YOUR 3-DAY JOURNEY" */}
        <ThreeDayTimeline />

        {/* INTERACTIVE MOOD SECTION */}
        <MoodSelector />

        {/* SECTION — "THINGS I WISH I COULD GIVE YOU RIGHT NOW" */}
        <ComfortCarousel />

        {/* LOVE LETTER SECTION */}
        <LoveLetter />

        {/* "NO PRESSURE" SECTION — TODAY'S RULES */}
        <RulesSection />

        {/* FINAL SECTION */}
        <FinalMessage />
      </main>

      {/* Hidden Secret Easter Egg Trigger Floating Heart Button (Bottom Right) */}
      <button
        onClick={() => setIsEasterEggOpen(true)}
        title="Psst... click me ❤️"
        aria-label="Secret Easter Egg"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-[#7A3046] text-white shadow-xl hover:scale-115 hover:rotate-12 transition-all duration-300 group border-2 border-[#FFF1E8] focus:outline-none"
      >
        <Heart className="w-5 h-5 fill-white group-hover:animate-pulse" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EFA8B8] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#EFA8B8]"></span>
        </span>
      </button>

      {/* Easter Egg Modal */}
      <EasterEggModal
        isOpen={isEasterEggOpen}
        onClose={() => setIsEasterEggOpen(false)}
      />
    </div>
  );
}
