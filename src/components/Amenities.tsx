import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Dumbbell, Move, Users, Leaf } from 'lucide-react';

const ZONES = [
  { id: 'cardio', name: 'Cardio Zone', icon: Activity, desc: 'Burn calories efficiently and improve endurance using world-class cardio equipment.', color: '#00D9FF', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2670&auto=format&fit=crop' },
  { id: 'strength', name: 'Strength Zone', icon: Dumbbell, desc: 'Build power, muscle, and confidence in our fully equipped strength area.', color: '#7CFF4D', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2670&auto=format&fit=crop' },
  { id: 'functional', name: 'Functional Training', icon: Move, desc: 'Enhance athletic performance through dynamic, full-body movement training.', color: '#FF6A00', image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f4ff?q=80&w=2669&auto=format&fit=crop' },
  { id: 'group', name: 'Group Studio', icon: Users, desc: 'Stay motivated through energetic group workouts designed for all fitness levels.', color: '#a855f7', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2670&auto=format&fit=crop' },
  { id: 'recovery', name: 'Recovery Corner', icon: Leaf, desc: 'Recover smarter so you can perform stronger.', color: '#3b82f6', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2720&auto=format&fit=crop' }
];

export function Amenities() {
  const [activeZone, setActiveZone] = useState<typeof ZONES[0]>(ZONES[0]);

  return (
    <section className="relative min-h-screen py-24 z-10 flex flex-col justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-display font-bold mb-4"
          >
            Explore Fly Fitness
          </motion.h2>
          <p className="text-xl text-gray-400 font-sans">
            Interactive Amenities Experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Abstract Interactive "Map" */}
          <div className="relative aspect-square md:aspect-video lg:aspect-square w-full max-w-lg mx-auto bg-black/40 rounded-3xl border border-white/5 p-8 flex flex-col gap-4 shadow-2xl glass-panel group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/5 to-transparent rounded-3xl pointer-events-none" />
            
            <div className="flex-1 flex gap-4">
              <button 
                onClick={() => setActiveZone(ZONES[0])}
                className={`flex-1 rounded-2xl relative overflow-hidden transition-all duration-300 group/btn ${activeZone.id === 'cardio' ? 'ring-2 ring-[#00D9FF] scale-[1.02] shadow-[0_0_20px_rgba(0,217,255,0.3)]' : 'hover:scale-[1.01]'}`}
              >
                <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover/btn:scale-110" style={{ backgroundImage: `url(${ZONES[0].image})`, filter: activeZone.id === 'cardio' ? 'brightness(1.1)' : 'brightness(0.3)' }} />
                <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
                <span className={`absolute inset-x-0 bottom-4 text-center font-display font-medium text-sm tracking-wide z-10 transition-colors ${activeZone.id === 'cardio' ? 'text-white' : 'text-gray-400'}`}>Cardio</span>
              </button>
              <div className="flex-1 flex flex-col gap-4">
                <button 
                  onClick={() => setActiveZone(ZONES[1])}
                  className={`flex-[2] rounded-2xl relative overflow-hidden transition-all duration-300 group/btn ${activeZone.id === 'strength' ? 'ring-2 ring-[#7CFF4D] scale-[1.02] shadow-[0_0_20px_rgba(124,255,77,0.3)]' : 'hover:scale-[1.01]'}`}
                >
                  <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover/btn:scale-110" style={{ backgroundImage: `url(${ZONES[1].image})`, filter: activeZone.id === 'strength' ? 'brightness(1.1)' : 'brightness(0.3)' }} />
                  <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <span className={`absolute inset-x-0 bottom-4 text-center font-display font-medium text-sm tracking-wide z-10 transition-colors ${activeZone.id === 'strength' ? 'text-white' : 'text-gray-400'}`}>Strength</span>
                </button>
                <button 
                  onClick={() => setActiveZone(ZONES[2])}
                  className={`flex-1 rounded-2xl relative overflow-hidden transition-all duration-300 group/btn ${activeZone.id === 'functional' ? 'ring-2 ring-[#FF6A00] scale-[1.02] shadow-[0_0_20px_rgba(255,106,0,0.3)]' : 'hover:scale-[1.01]'}`}
                >
                  <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover/btn:scale-110" style={{ backgroundImage: `url(${ZONES[2].image})`, filter: activeZone.id === 'functional' ? 'brightness(1.1)' : 'brightness(0.3)' }} />
                  <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <span className={`absolute inset-x-0 bottom-4 text-center font-display font-medium text-sm tracking-wide z-10 transition-colors ${activeZone.id === 'functional' ? 'text-white' : 'text-gray-400'}`}>Functional</span>
                </button>
              </div>
            </div>
            <div className="flex-[0.4] flex gap-4">
              <button 
                onClick={() => setActiveZone(ZONES[3])}
                className={`flex-[2] rounded-2xl relative overflow-hidden transition-all duration-300 group/btn ${activeZone.id === 'group' ? 'ring-2 ring-[#a855f7] scale-[1.02] shadow-[0_0_20px_rgba(168,85,247,0.3)]' : 'hover:scale-[1.01]'}`}
              >
                <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover/btn:scale-110" style={{ backgroundImage: `url(${ZONES[3].image})`, filter: activeZone.id === 'group' ? 'brightness(1.1)' : 'brightness(0.3)' }} />
                <div className="absolute inset-0 bg-black/40 pointer-events-none transition-opacity duration-300" style={{ opacity: activeZone.id === 'group' ? 0.2 : 0.6 }} />
                <span className={`absolute inset-0 flex items-center justify-center font-display font-medium text-sm tracking-wide z-10 transition-colors pointer-events-none ${activeZone.id === 'group' ? 'text-white' : 'text-gray-400'}`} style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Studio</span>
              </button>
              <button 
                onClick={() => setActiveZone(ZONES[4])}
                className={`flex-1 rounded-2xl relative overflow-hidden transition-all duration-300 group/btn ${activeZone.id === 'recovery' ? 'ring-2 ring-[#3b82f6] scale-[1.02] shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'hover:scale-[1.01]'}`}
              >
                <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover/btn:scale-110" style={{ backgroundImage: `url(${ZONES[4].image})`, filter: activeZone.id === 'recovery' ? 'brightness(1.1)' : 'brightness(0.3)' }} />
                <div className="absolute inset-0 bg-black/40 pointer-events-none transition-opacity duration-300" style={{ opacity: activeZone.id === 'recovery' ? 0.2 : 0.6 }} />
                <span className={`absolute inset-0 flex items-center justify-center font-display font-medium text-sm tracking-wide z-10 transition-colors pointer-events-none ${activeZone.id === 'recovery' ? 'text-white' : 'text-gray-400'}`} style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Recovery</span>
              </button>
            </div>
          </div>

          {/* Info Panel */}
          <div className="flex flex-col justify-center h-full min-h-[300px]">
             <AnimatePresence mode="wait">
               <motion.div
                 key={activeZone.id}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 transition={{ duration: 0.3 }}
                 className="flex flex-col"
               >
                 <activeZone.icon className="w-12 h-12 mb-6" style={{ color: activeZone.color }} />
                 <h3 className="text-3xl font-display font-bold text-white mb-4">{activeZone.name}</h3>
                 <p className="text-lg text-gray-400 font-sans leading-relaxed mb-8 max-w-md">
                   {activeZone.desc}
                 </p>
                 <button className="self-start px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-full transition-colors flex items-center gap-2">
                    Book A Live Tour
                 </button>
               </motion.div>
             </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
