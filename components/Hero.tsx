
import React, { useRef } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = containerRef.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const xRotation = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 20 });
  const yRotation = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-10"
        >
          <div className="flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-[1px] bg-white/20" />
              <span className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">
                Available for worldwide projects
              </span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-extrabold tracking-tighter leading-[0.85] text-white">
              Prudhvi<br />
              <span className="text-white/10 italic">Creative</span><br />
              Developer
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-white/40 max-w-lg leading-relaxed font-light tracking-tight">
            Engineering premium digital products with a focus on business growth, high-performance code, and uncompromising aesthetics.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <motion.a
              href="#projects"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 bg-white text-black rounded-full font-bold text-lg transition-shadow hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              View Work
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 bg-transparent text-white border border-white/10 rounded-full font-bold text-lg transition-all"
            >
              Hire Me
            </motion.a>
          </div>
        </motion.div>

        {/* Right Side: Visual Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            rotateX: xRotation,
            rotateY: yRotation,
            perspective: 1200
          }}
          className="relative group hidden lg:block"
        >
          <div className="relative w-full aspect-[4/5] max-w-[550px] mx-auto rounded-[2rem] overflow-hidden border border-white/5 bg-neutral-900 shadow-2xl">
            {/* Soft Glow Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent z-10 opacity-80" />
            <div className="absolute -inset-1 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <motion.img 
              src="https://res.cloudinary.com/dwye1ye9z/image/upload/v1765729942/prudhvi_bq8clq.jpg" 
              alt="Prudhvi"
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 scale-105 group-hover:scale-100"
            />
            
            {/* Status Indicator */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-10 left-10 right-10 flex items-center justify-between z-20"
            >
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 px-6 py-3 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                  <span className="text-white/90 text-sm font-semibold tracking-tight">Open for collaboration</span>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/5 rounded-full pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 border border-white/5 rounded-full pointer-events-none" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
