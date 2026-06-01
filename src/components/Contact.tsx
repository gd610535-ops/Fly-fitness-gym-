import { motion } from 'motion/react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';

export function Contact() {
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
            No More Excuses.
          </motion.h2>
          <p className="text-xl text-[#00D9FF] font-sans">
            We Are Right Around The Corner.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Map & Address */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden glass-panel flex items-center justify-center p-1">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.318464375338!2d77.3195252!3d28.6273641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce4c81f08d0ab%3A0xc63b827acac05523!2sKhichripur%2C%20New%20Delhi%2C%20Delhi%20110091!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(80%) contrast(120%) grayscale(50%)" }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl"
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-between">
              <div className="flex items-start gap-4">
                <div className="p-3 glass-panel rounded-xl text-[#00D9FF]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg mb-1">Fly Fitness Gym</h4>
                  <p className="text-gray-400 font-sans text-sm">Khichdipur, New Delhi<br />Near Local Landmark</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <a href="tel:+919876543210" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-[#7CFF4D]" />
                  <span>+91 98765 43210</span>
                </a>
                <a href="mailto:join@flyfitness.in" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 text-[#FF6A00]" />
                  <span>join@flyfitness.in</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 md:p-10"
          >
            <h3 className="text-2xl font-display font-bold mb-6">Start Your Transformation</h3>
            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400 font-sans">Full Name</label>
                <input type="text" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00D9FF] transition-colors" placeholder="John Doe" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400 font-sans">Phone Number</label>
                <input type="tel" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00D9FF] transition-colors" placeholder="+91 00000 00000" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400 font-sans">Email Address</label>
                <input type="email" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00D9FF] transition-colors" placeholder="john@example.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400 font-sans">Fitness Goal</label>
                <select className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00D9FF] transition-colors appearance-none">
                  <option>Select a goal</option>
                  <option>Weight Loss</option>
                  <option>Muscle Building</option>
                  <option>Endurance</option>
                  <option>General Fitness</option>
                </select>
              </div>
              <button className="mt-4 px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#7CFF4D] text-black font-bold rounded-xl hover:opacity-90 transition-opacity">
                Send Request
              </button>
            </form>
          </motion.div>
        </div>

        {/* High-Converting Offer Banner */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="relative overflow-hidden rounded-3xl group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6A00] to-[#FF0055] opacity-90" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMSI+PC9yZWN0Pgo8L3N2Zz4=')] opacity-20" />
          
          <div className="relative z-10 p-10 md:p-16 flex flex-col items-center justify-center text-center">
            <div className="inline-block px-4 py-1 bg-black/30 rounded-full text-white/90 text-sm font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
              🔥 Limited Time Offer
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-8">
              Join Fly Fitness Now & Get <br className="hidden md:block"/>
              <span className="text-black">20% Off Your First Month</span>
            </h2>
            
            <button className="px-10 py-5 bg-black text-white text-lg font-bold rounded-full hover:scale-105 transition-transform shadow-2xl mb-10 flex items-center gap-2">
              JOIN FLY FITNESS NOW
            </button>

            <div className="flex flex-wrap justify-center gap-6">
              {[
                { text: 'Free Trial Available' },
                { text: 'Professional Trainers' },
                { text: 'Flexible Membership Plans' },
                { text: 'Beginner Friendly' },
                { text: 'Results Driven' }
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-white/90 font-medium">
                  <CheckCircle2 className="w-5 h-5" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
