import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Zap, Terminal, Cpu, Layout, Database, Smartphone, X, Send, Sparkles } from 'lucide-react';

import { MdKeyboardArrowRight } from "react-icons/md";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal State
  const { scrollY } = useScroll();
  const yContent = useTransform(scrollY, [0, 400], [0, -40]);
  const opacityHeader = useTransform(scrollY, [0, 300], [1, 0.2]);

  const stack = [
    { name: 'Next.js 15', icon: Layout, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { name: 'Flutter', icon: Smartphone, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
    { name: 'Node.js', icon: Zap, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    { name: 'PHP Laravel', icon: Database, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#020205]  pt-28 pb-4 md:pb-14">
      
      {/* BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L30 60M0 30L60 30' fill='none' stroke='white' stroke-width='1'/%3E%3C/svg%3E")` }} 
        />
      </div>

      {/* HEADER MESSAGING */}
      <motion.div style={{ y: yContent, opacity: opacityHeader }} className="relative z-20 max-w-7xl mx-auto px-6 text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
          <Terminal size={14} className="text-primary-400" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Engineering.Deploy.Scale</span>
        </div>

        <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">
          HIGH PERFORMANCE <br />
          <span className="bg-gradient-to-r from-primary-400 via-white to-accent-400 bg-clip-text text-transparent italic">
            SOFTWARE LOGIC
          </span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
          We architect digital resilience using the world's most powerful execution environments.
        </p>
      </motion.div>

      {/* TECH STACK UNITS */}
      <div className="relative z-20 w-full max-w-6xl px-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        {stack.map((tech, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className={`group relative p-6 rounded-[2rem] border ${tech.border} ${tech.bg} backdrop-blur-sm overflow-hidden`}
          >
            <tech.icon className={`${tech.color} mb-4 group-hover:scale-110 transition-transform`} size={32} />
            <h3 className="text-white font-bold text-lg mb-1 tracking-tight">{tech.name}</h3>
            <div className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Active Module</span>
            </div>
            <span className="absolute -bottom-4 -right-2 text-white/5 font-black text-6xl italic">0{i+1}</span>
          </motion.div>
        ))}
      </div>

      {/* HUD FOOTER WITH FUNCTIONAL BUTTON */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-20 relative z-20 w-full max-w-4xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl gap-8">
          <div className="flex gap-12">
            {[ { label: 'Uptime', val: '99.9%' }, { label: 'Engine', val: 'V8/Zend' }, { label: 'Security', val: 'SSL+' } ].map((s, i) => (
              <div key={i}>
                <div className="text-[9px] font-black uppercase tracking-widest text-gray-500 mb-1">{s.label}</div>
                <div className="text-xl font-black text-white tracking-tighter">{s.val}</div>
              </div>
            ))}
          </div>

          {/* FIXED BUTTON: Added onClick handler */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group relative px-8 py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)] flex items-center gap-3"
          >
             Initiate Project Brief
             <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>

      {/* PROJECT BRIEF MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#020205]/90 backdrop-blur-2xl flex items-center justify-center p-6"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div 
              initial={{ y: 50, scale: 0.9, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 50, scale: 0.9, opacity: 0 }}
              className="bg-[#0d0d14] border border-white/10 rounded-[3rem] max-w-2xl w-full p-8 md:p-12 relative shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
              
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-accent-400" size={20} />
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Transmission Unit</h2>
              </div>

              <div className="space-y-6">
                <p className="text-gray-400 text-lg leading-relaxed">
                  Ready to architect your roadmap? Our technical leads are currently online for discovery sessions.
                </p>
                
                <div className="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                  <div className="font-mono text-sm">
                    <p className="text-primary-400 flex gap-1"><MdKeyboardArrowRight size={"18px"} /> GET /api/discovery/initiate</p>
                    <p className="text-accent-400 flex gap-1 "><MdKeyboardArrowRight size={"18px"} /> 200 OK - Secure Connection Established</p>
                  </div>
                  <div className="h-px bg-white/10 w-full" />
                  <p className="text-white font-bold tracking-tight">Direct Access: <span className="text-primary-400">contact@imalio.com</span></p>
                </div>

                <a 
                  href="mailto:contact@imalio.com" 
                  className="w-full flex items-center justify-center gap-3 py-5 bg-primary-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-primary-500 transition-colors"
                >
                  <Send size={18} /> Open Secure Mail
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;  