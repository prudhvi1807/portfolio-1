
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <div className="text-xl font-bold">Prudhvi<span className="text-white/20">.</span></div>
          <p className="text-white/30 text-xs">© 2024 Design & Engineering. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-8">
          {['LinkedIn', 'Twitter', 'GitHub', 'Dribbble'].map((social) => (
            <a
              key={social}
              href="#"
              className="text-white/40 hover:text-white text-sm font-medium transition-colors"
            >
              {social}
            </a>
          ))}
        </div>

        <div className="text-white/30 text-xs font-medium">
          6th Sem B.Tech • Web Freelancer
        </div>
      </div>
    </footer>
  );
};

export default Footer;
