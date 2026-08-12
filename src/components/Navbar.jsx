import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Menu, X } from 'lucide-react';
import AudioPlayer from './AudioPlayer';

export default function Navbar({ onOpenEasterEgg }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'comfort', label: 'Comfort' },
    { id: 'timeline', label: '3 Days' },
    { id: 'mood', label: 'Mood' },
    { id: 'for-you', label: 'For You' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section tracking
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 sm:px-8 py-3 ${
        scrolled
          ? 'glass-nav py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollToSection('hero')}
            className="group flex items-center gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A3046] rounded-lg"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#EFA8B8] to-[#F8D7DF] flex items-center justify-center text-[#7A3046] shadow-sm group-hover:scale-105 transition-transform duration-300">
              <Heart className="w-4 h-4 fill-[#7A3046] text-[#7A3046]" />
            </span>
            <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-[#241B1E] group-hover:text-[#7A3046] transition-colors">
              Three More Days
            </span>
          </button>

          {/* Secret Easter Egg Icon in Navbar */}
          <button
            onClick={onOpenEasterEgg}
            title="A secret button for you..."
            aria-label="Secret message"
            className="ml-1 p-1 text-[#EFA8B8] hover:text-[#7A3046] hover:scale-125 transition-all duration-300 opacity-60 hover:opacity-100 focus:outline-none"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#7A3046]" />
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/50 backdrop-blur-md p-1.5 rounded-full border border-[#EFA8B8]/30 shadow-xs">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-[#7A3046] text-[#FFF8F6] shadow-sm shadow-[#7A3046]/20 font-semibold'
                    : 'text-[#786A6F] hover:text-[#241B1E] hover:bg-white/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Audio Player & Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          <AudioPlayer />

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 text-[#241B1E] hover:text-[#7A3046] rounded-full hover:bg-white/60 transition-colors focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 mt-2 p-4 glass-card rounded-2xl border border-[#EFA8B8]/40 shadow-xl flex flex-col gap-2 animate-in fade-in slide-in-from-top-4 duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeSection === item.id
                  ? 'bg-[#7A3046] text-[#FFF8F6] font-semibold'
                  : 'text-[#241B1E] hover:bg-white/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
