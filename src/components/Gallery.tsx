import { motion } from 'motion/react';

const gymFloor = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop";
const heavyLifting = "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1470&auto=format&fit=crop";
const functionalZone = "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2670&auto=format&fit=crop";

export function Gallery() {
  return (
    <section className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative w-full">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-display font-bold mb-4"
          >
            The Fly Experience
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 font-sans"
          >
            Immerse yourself in our premium facilities.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-8 rounded-3xl overflow-hidden glass-panel relative group"
          >
            <img 
              src={gymFloor} 
              alt="Gym Floor" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8">
              <div className="text-[#00D9FF] font-mono text-xs font-bold tracking-widest uppercase mb-2">Facility</div>
              <div className="text-2xl font-display font-bold text-white">Authentic Iron Equipment</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 rounded-3xl overflow-hidden glass-panel relative group"
          >
            <img 
              src={heavyLifting} 
              alt="Heavy Lifting Weights" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8">
              <div className="text-[#FF6A00] font-mono text-xs font-bold tracking-widest uppercase mb-2">Strength</div>
              <div className="text-xl font-display font-bold text-white">Heavy Lifting</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-12 rounded-3xl overflow-hidden glass-panel relative group h-[400px]"
          >
            <img 
              src={functionalZone} 
              alt="Functional Zone" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <div className="text-[#7CFF4D] font-mono text-xs font-bold tracking-widest uppercase mb-2">Movement</div>
              <div className="text-3xl font-display font-bold text-white">Desi Functional Training</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
