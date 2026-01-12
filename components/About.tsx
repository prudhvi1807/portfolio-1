
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-48 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-white/20 mb-12 block">Philosophy</span>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-[0.9] tracking-tighter">
              Minimalism is the <br /> 
              <span className="text-white/20">ultimate complexity.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-7 flex flex-col gap-12"
          >
            <p className="text-2xl md:text-3xl text-white/50 leading-snug font-light tracking-tight">
              Currently a 3rd-year B.Tech student at the peak of my academic journey (Sem 6), I blend theoretical computer science with practical, high-end freelance engineering.
            </p>
            
            <p className="text-lg text-white/30 leading-relaxed font-light">
              I specialize in bridging the gap between design and development. Every pixel I place and every line of code I write is intentional, aimed at creating an emotional connection between the product and the user. My work is trusted by founders who value aesthetics as much as performance.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-16 border-t border-white/5">
              <div>
                <h4 className="text-white text-4xl font-black tracking-tighter">15+</h4>
                <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest mt-2">Projects</p>
              </div>
              <div>
                <h4 className="text-white text-4xl font-black tracking-tighter">99.9%</h4>
                <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest mt-2">Uptime</p>
              </div>
              <div className="hidden md:block">
                <h4 className="text-white text-4xl font-black tracking-tighter">B.Tech</h4>
                <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest mt-2">3-2 Student</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
