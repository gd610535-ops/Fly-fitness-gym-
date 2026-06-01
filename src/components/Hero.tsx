import { motion } from 'motion/react';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex flex-col gap-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight">
                Defy Your Limits.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#7CFF4D]">
                  Elevate Your Fitness.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-lg text-gray-400 font-sans max-w-xl leading-relaxed"
            >
              Welcome to <span className="text-white font-semibold flex items-center gap-2 inline-flex">Fly Fitness</span> — where cutting-edge technology meets elite training in Khichdipur. Your transformation starts here.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button className="group relative px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00D9FF] to-[#7CFF4D] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2 group-hover:text-black">
                  Claim Your Free Trial Pass
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <button className="px-8 py-4 glass-panel text-white font-semibold rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors">
                <Play className="w-5 h-5 fill-white" />
                Watch Gym Experience
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-8 pb-4"
            >
              {['Certified Coaches', 'Premium Equipment', 'Modern Facilities', 'Transformation-Focused'].map((feature, i) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-gray-400 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#00D9FF]" />
                  {feature}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
