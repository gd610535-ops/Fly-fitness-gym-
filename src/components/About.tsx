import { motion } from 'motion/react';
import { useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const WORDS = ['STRENGTH', 'ENDURANCE', 'DISCIPLINE', 'COMMUNITY', 'EVOLUTION'];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -200]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center py-24 overflow-hidden z-10">
      <div className="absolute inset-0 pointer-events-none opacity-10 font-display font-bold text-[10vw] flex flex-col justify-center items-center leading-none text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>
        <motion.div style={{ x: y1 }} className="whitespace-nowrap">STRENGTH &bull; ENDURANCE &bull; DISCIPLINE</motion.div>
        <motion.div style={{ x: y2 }} className="whitespace-nowrap">COMMUNITY &bull; EVOLUTION &bull; FOCUS</motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl sm:text-5xl font-display font-bold mb-8"
          >
            The Fly Fitness Mindset
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="space-y-6 text-lg sm:text-xl text-gray-300 font-sans leading-relaxed"
          >
            <p>
              At <strong className="text-white font-semibold">Fly Fitness</strong>, fitness is more than a workout. It's a commitment to becoming stronger, healthier, and more confident every single day.
            </p>
            <p>
              We've created an environment where advanced equipment, expert coaching, and a powerful community come together to help you unlock your highest potential.
            </p>
            <p className="text-[#00D9FF]">
              Whether you're starting your fitness journey or pushing for elite performance, Fly Fitness gives you the tools to evolve beyond your limits.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { label: 'Trained', value: '500+', unit: 'Members' },
              { label: 'Weekly', value: '50+', unit: 'Classes' },
              { label: 'Elite', value: '10+', unit: 'Trainers' },
              { label: 'Commitment', value: '100%', unit: 'To Results' },
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="glass-panel p-6 border-t border-[#00D9FF]/20 text-center"
              >
                <div className="text-3xl font-display font-bold text-white mb-2">{stat.value}</div>
                <div className="text-xs text-gray-400 font-mono tracking-wider uppercase">{stat.unit}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
