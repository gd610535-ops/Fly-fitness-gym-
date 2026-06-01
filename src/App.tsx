/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scene } from './components/Scene';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { Amenities } from './components/Amenities';
import { Contact } from './components/Contact';

import { Gallery } from './components/Gallery';

export default function App() {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past hero
      if (window.scrollY > window.innerHeight * 0.8) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative w-full bg-[#080808] text-white">
      {/* 3D Background */}
      <Scene />

      {/* Main Content */}
      <main className="relative z-10 w-full overflow-hidden">
        <Hero />
        <About />
        <Features />
        <Gallery />
        <Amenities />
        <Contact />
      </main>

      {/* Global Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-black/50 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-display font-bold text-white flex items-center gap-2">
            Fly Fitness
          </div>
          <div className="text-sm text-gray-500 font-sans">
            © {new Date().getFullYear()} Fly Fitness Khichdipur. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Conversion-Focused Sticky CTA */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-3rem)] max-w-sm"
          >
            <div className="glass-panel p-2 pl-6 rounded-full flex items-center justify-between shadow-[0_10px_40px_rgba(0,217,255,0.2)] border-[#00D9FF]/30 bg-black/80 backdrop-blur-md">
              <div className="flex flex-col">
                <span className="text-xs text-[#00D9FF] font-bold uppercase tracking-wider">🚀 Free Trial Pass</span>
                <span className="text-sm font-medium text-white/90">Available Now</span>
              </div>
              <button className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors text-sm whitespace-nowrap">
                Claim Yours
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
