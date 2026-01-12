
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="relative p-16 md:p-32 rounded-[4rem] overflow-hidden bg-white text-black text-center shadow-[0_50px_100px_-20px_rgba(255,255,255,0.05)]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.4em] mb-10 text-black/30">Get in touch</span>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-16">
              Let's craft <br />
              <span className="text-black/20">something great.</span>
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full">
              <motion.a
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:hello@prudhvi.dev"
                className="w-full sm:w-auto px-16 py-6 bg-black text-white rounded-full font-bold text-xl transition-all shadow-2xl hover:shadow-black/20"
              >
                Send Email
              </motion.a>
              <motion.a
                whileHover={{ y: -5, scale: 1.02, backgroundColor: "rgba(0,0,0,0.04)" }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/919381871936"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-16 py-6 bg-transparent text-black border-2 border-black/5 rounded-full font-bold text-xl transition-all"
              >
                WhatsApp
              </motion.a>
            </div>
            
            <p className="mt-16 text-black/40 text-sm font-medium">Typically responds within 2 hours</p>
          </motion.div>
          
          {/* High-end minimalist background detail */}
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none select-none overflow-hidden">
             <div className="absolute -top-1/2 -left-1/2 w-full h-full border border-black rounded-full" />
             <div className="absolute -bottom-1/2 -right-1/2 w-full h-full border border-black rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
