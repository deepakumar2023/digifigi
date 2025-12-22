import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, ArrowLeft, Smartphone, Tablet, 
  Layers, Zap, Palette, Globe, ShieldCheck, Cpu, Server
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Flutter Cross-Platform', desc: 'Single-codebase mastery for high-performance iOS and Android apps.' },
  { title: 'UX/UI Engineering', desc: 'Immersive, fluid animations and human-centric design patterns.' },
  { title: 'App Store Optimization', desc: 'Strategic global positioning for maximum reach and visibility.' },
  { title: 'Node.js & PHP Backends', desc: 'Reliable server-side logic powered by Node.js and Laravel/PHP.' },
];

export default function ServiceMobileApps() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white selection:bg-accent-500 selection:text-white">
      {/* Dynamic Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-accent-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <Link to="/" className="group inline-flex items-center text-gray-400 hover:text-accent-400 mb-12 transition-all">
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Innovation Hub
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-sm font-medium mb-6">
              Expert Flutter Engineering
            </span>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              Seamless <br />
              <span className="bg-gradient-to-r from-accent-400 via-primary-400 to-accent-400 bg-clip-text text-transparent">
                Flutter Apps
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              We design and build engaging, high-performance mobile applications using Flutter, powered by robust Node.js and PHP server-side ecosystems. One codebase, zero compromise.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-accent-600 to-primary-500 text-white rounded-2xl font-bold hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.5)] transition-all">
                Launch Your App
              </a>
              <div className="flex items-center gap-4 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center border-2 border-[#050508]" title="Dart/Flutter">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/flutter/flutter-original.svg" className="w-4 h-4" alt="Flutter" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center border-2 border-[#050508]" title="Node.js">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" className="w-4 h-4" alt="Node" />
                  </div>
                </div>
                <span className="text-sm font-semibold text-gray-300 italic">Flutter + Dual-Backend Core</span>
              </div>
            </div>
          </motion.div>

          {/* Device Mockup Visual */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[400px] aspect-[9/16] bg-white/5 backdrop-blur-3xl rounded-[3rem] p-4 border border-white/20 shadow-2xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800" 
                alt="App Design" 
                className="w-full h-full object-cover rounded-[2.5rem] opacity-80 group-hover:scale-105 transition-transform duration-700" 
              />
              {/* Floating Performance Badge */}
              <motion.div 
                animate={{ x: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="absolute top-1/4 -left-8 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center"><Zap className="w-4 h-4 text-green-400" /></div>
                  <div>
                    <div className="text-xs text-gray-400">FPS Stability</div>
                    <div className="text-sm font-bold text-white">60 FPS</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bento Grid Features */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32"
        >
          {features.map((f, i) => (
            <motion.div key={i} variants={item} className="group p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/[0.08] transition-all">
              <div className="w-12 h-12 bg-primary-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-6 h-6 text-primary-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Comprehensive Architecture Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2 p-12 rounded-[3rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10 relative overflow-hidden">
            <h3 className="text-3xl font-bold mb-10 flex items-center gap-4">
              <Layers className="w-8 h-8 text-accent-400" />
              Mobile Infrastructure
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <Palette className="w-6 h-6 text-accent-400 mb-3" />
                  <h4 className="font-bold mb-1">Flutter Visuals</h4>
                  <p className="text-sm text-gray-400">Pixel-perfect UI across all screens using Flutter's engine.</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <Server className="w-6 h-6 text-accent-400 mb-3" />
                  <h4 className="font-bold mb-1">PHP/Laravel Logic</h4>
                  <p className="text-sm text-gray-400">Robust, secure business logic and CMS integrations.</p>
                </div>
              </div>
              <div className="space-y-4 md:mt-8">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <Cpu className="w-6 h-6 text-accent-400 mb-3" />
                  <h4 className="font-bold mb-1">Node.js Performance</h4>
                  <p className="text-sm text-gray-400">Real-time data sync and event-driven backend services.</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <ShieldCheck className="w-6 h-6 text-accent-400 mb-3" />
                  <h4 className="font-bold mb-1">Security First</h4>
                  <p className="text-sm text-gray-400">Encrypted data channels and secure API authentication.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="p-10 rounded-[3rem] bg-primary-600/10 border border-primary-500/20 flex-1">
              <h4 className="text-xl font-bold mb-6 italic tracking-tight">The Stack</h4>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/flutter/flutter-original.svg" className="w-6 h-6" alt="Flutter" />
                    <span className="text-sm font-bold">Flutter (Dart)</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" className="w-6 h-6" alt="Node" />
                    <span className="text-sm font-bold">Node.js / Express</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg" className="w-6 h-6" alt="PHP" />
                    <span className="text-sm font-bold">PHP / Laravel</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg" className="w-6 h-6" alt="PostgreSQL" />
                    <span className="text-sm font-bold">PostgreSQL / MySQL</span>
                </div>
              </div>
            </div>
            
            <div className="p-10 rounded-[3rem] bg-accent-500 text-[#050508]">
              <h4 className="text-xl font-bold mb-4 italic">The Imalio Standard</h4>
              <p className="text-sm font-medium leading-relaxed mb-6">
                We bridge the gap between stunning Flutter frontends and powerful dual-backend architectures, ensuring sub-second response times and 99.9% uptime.
              </p>
              <div className="text-4xl font-black italic opacity-20 uppercase tracking-tighter">Velocity</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}