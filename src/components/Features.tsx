import { motion } from 'motion/react';
import { Target, Zap, Flame, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    icon: Target,
    title: 'Elite Trainers',
    description: 'Expert guidance to ensure every rep counts and safety comes first.',
    color: 'from-[#00D9FF]'
  },
  {
    icon: Zap,
    title: 'Premium Bio-Mechanic Equipment',
    description: 'Train with the absolute best to maximize gains and minimize injury risks.',
    color: 'from-[#7CFF4D]'
  },
  {
    icon: Flame,
    title: 'Dynamic Group Classes',
    description: 'From high-octane HIIT sessions to explosive functional workouts, there\'s a class for every goal.',
    color: 'from-[#FF6A00]'
  },
  {
    icon: Sparkles,
    title: 'Luxury Amenities',
    description: 'Hygienic locker rooms, premium recovery zones, nutrition support, and an inspiring community.',
    color: 'from-purple-500' // using purple as an accent
  }
];

export function Features() {
  return (
    <section className="relative min-h-screen py-24 z-10 flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-display font-bold mb-4"
          >
            Why Choose Us?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 font-sans"
          >
            Why Athletes & Beginners Choose Fly Fitness
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative glass-panel p-8 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color} to-transparent opacity-50 group-hover:opacity-100 transition-opacity`} />
              
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-white/5 border border-white/10 group-hover:border-white/20 transition-colors`}>
                <feature.icon className="w-7 h-7 text-white group-hover:text-white pb-0" />
              </div>
              
              <h3 className="text-2xl font-display font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 font-sans leading-relaxed">{feature.description}</p>
              
              {/* Neon glow effect on hover */}
              <div className={`absolute -inset-[100%] z-[-1] opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-3xl bg-gradient-to-tr ${feature.color} to-transparent`} />
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-1 bg-gradient-to-r from-[#00D9FF] via-[#7CFF4D] to-[#FF6A00] rounded-2xl"
        >
          <div className="bg-[#080808] rounded-xl p-8 sm:p-12 text-center flex flex-col items-center justify-center">
            <h3 className="text-3xl sm:text-4xl font-display font-bold mb-6">Ready to Become Your Strongest Self?</h3>
            <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              Start Your Journey Today
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
