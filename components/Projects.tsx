
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
      className="group"
    >
      <div className="relative aspect-[16/11] rounded-[2.5rem] overflow-hidden bg-neutral-900 border border-white/5 transition-colors group-hover:border-white/20">
        <motion.img 
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover brightness-[0.8] group-hover:brightness-100 transition-all duration-1000 scale-105 group-hover:scale-100"
        />
        
        {/* Soft shadow transition */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
        
        {/* Overlay Content */}
        <div className="absolute inset-0 p-10 flex flex-col justify-end">
          <div className="flex flex-wrap gap-2 mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
            {project.tags.map(tag => (
              <span key={tag} className="px-4 py-1.5 bg-white/5 backdrop-blur-xl rounded-full text-[9px] font-bold uppercase tracking-widest text-white/70 border border-white/10">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-3xl font-extrabold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-75 tracking-tight">
            {project.title}
          </h3>
          <p className="text-white/40 text-base line-clamp-2 mb-8 font-light max-w-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-100">
            {project.description}
          </p>
          <div className="overflow-hidden">
             <a href={project.link} className="flex items-center gap-3 text-white font-bold text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-700 delay-150">
              Explore Project
              <span className="text-xl">→</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-40 px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-12">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.4em] uppercase text-white/20 mb-10 block"
            >
              Selected Portfolio
            </motion.span>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.9]">
              Engineering excellence <br />
              <span className="text-white/10">one project at a time.</span>
            </h3>
          </div>
          <motion.a 
            href="#" 
            whileHover={{ x: 5 }}
            className="text-white/40 hover:text-white transition-all flex items-center gap-4 text-sm font-bold uppercase tracking-widest pb-2 border-b border-white/10"
          >
            All Projects 
            <span>→</span>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
