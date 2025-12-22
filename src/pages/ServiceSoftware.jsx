import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, ArrowLeft, Terminal, Cpu, Cloud, 
  Zap, Code2, ShieldCheck, Layers, Rocket, 
  Server, Database, Activity, Lock, Layout, ShoppingCart, Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'eCommerce Ecosystems', desc: 'Custom, high-conversion online stores with secure payment gateways.' },
  { title: 'Personal & Brand Sites', desc: 'Stunning personal portfolios and corporate websites that capture attention.' },
  { title: 'Full-Stack Performance', desc: 'Blazing fast frontends using React/Vite and robust PHP/Node backends.' },
  { title: 'Dynamic Web Apps', desc: 'Scalable SaaS platforms tailored to your specific business logic.' },
];

export default function ServiceSoftware() {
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
    <div className="min-h-screen bg-[#0a0a0f] text-white selection:bg-accent-500 selection:text-white">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <Link to="/" className="group inline-flex items-center text-gray-400 hover:text-accent-400 mb-12 transition-all">
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Hub
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent-400 text-sm font-medium mb-6">
              Bespoke Web Development
            </span>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              We Build <br />
              <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                Digital Stores
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              From high-traffic eCommerce platforms to sleek personal portfolios, we engineer websites using React, Next.js, and Vite, powered by enterprise-grade PHP and Node.js backends.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-2xl font-bold hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] transition-all">
                Launch Your Project
              </a>
              <div className="flex -space-x-3">
                 <div className="w-12 h-12 rounded-full bg-white/5 border-2 border-[#0a0a0f] flex items-center justify-center p-2 backdrop-blur-md" title="Next.js">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" alt="Next.js" className="invert" />
                 </div>
                 <div className="w-12 h-12 rounded-full bg-white/5 border-2 border-[#0a0a0f] flex items-center justify-center p-2 backdrop-blur-md" title="Vite">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg" alt="Vite" />
                 </div>
                 <div className="w-12 h-12 rounded-full bg-white/5 border-2 border-[#0a0a0f] flex items-center justify-center p-2 backdrop-blur-md" title="Material UI">
                    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/materialui/materialui-original.svg" alt="MUI" />
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Code/Performance Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="relative"
          >
            <div className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-1 border border-white/10 shadow-2xl overflow-hidden">
              <div className="bg-[#0d0d14] rounded-[22px] p-8 font-mono text-sm leading-relaxed">
                <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                   <Activity className="w-4 h-4 text-green-500" />
                   <span className="text-gray-500 uppercase tracking-widest text-[10px]">Lighthouse Score: 98% Mobile / 100% Desktop</span>
                </div>
                <p className="text-accent-400">// Tailwind & Material UI Config</p>
                <p className="text-gray-400">theme: {'{'} primary: '#4f46e5', accent: '#06b6d4' {'}'}</p>
                
                <p className="mt-4 text-accent-400">// Optimized Data Fetching</p>
                <p className="text-gray-400">const products = await nodeBackend.get('shop/items');</p>
                <p className="text-primary-400">return &lt;ProductGrid items={'{'}products{'}'} /&gt;;</p>
              </div>
            </div>
            {/* Speed Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-6 -right-6 bg-accent-500 rounded-3xl p-6 shadow-xl"
            >
              <Zap className="w-8 h-8 text-white mb-2" />
              <div className="text-2xl font-bold tracking-tighter">0.4s</div>
              <div className="text-xs opacity-80 uppercase tracking-widest">FCP Speed</div>
            </motion.div>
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
            <motion.div key={i} variants={item} className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] transition-all">
              <div className="w-12 h-12 bg-accent-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-6 h-6 text-accent-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Modern Workflow Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 rounded-[40px] bg-gradient-to-br from-white/10 to-transparent border border-white/10">
              <Layout className="w-10 h-10 text-primary-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Frontend Excellence</h3>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3"><Code2 className="w-4 h-4" /> React & Next.js Frameworks</li>
                <li className="flex items-center gap-3"><Zap className="w-4 h-4" /> Vite-powered Fast Builds</li>
                <li className="flex items-center gap-3"><Layers className="w-4 h-4" /> Tailwind & Material UI Styling</li>
                <li className="flex items-center gap-3"><Globe className="w-4 h-4" /> Fully Responsive SEO-Ready Sites</li>
              </ul>
            </div>

            <div className="p-10 rounded-[40px] bg-gradient-to-br from-white/10 to-transparent border border-white/10">
              <Server className="w-10 h-10 text-accent-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Backend Authority</h3>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3"><ShieldCheck className="w-4 h-4" /> Secure PHP & Laravel APIs</li>
                <li className="flex items-center gap-3"><Cpu className="w-4 h-4" /> High-Performance Node.js Engines</li>
                <li className="flex items-center gap-3"><Database className="w-4 h-4" /> SQL (MySQL/Postgres) & NoSQL</li>
                <li className="flex items-center gap-3"><Lock className="w-4 h-4" /> Secure Payment & Auth Systems</li>
              </ul>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="p-8 rounded-3xl bg-primary-600/10 border border-primary-500/20">
              <ShoppingCart className="w-8 h-8 text-primary-400 mb-4" />
              <h4 className="text-lg font-bold mb-4">eCommerce Power</h4>
              <p className="text-gray-400 text-sm mb-4">We specialize in custom shops that convert visitors into customers.</p>
              <div className="flex flex-wrap gap-2">
                {['Cart Logic', 'Checkout', 'Payments', 'Inventory'].map(t => (
                  <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-gray-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-[2rem] bg-accent-600/10 border border-accent-500/20">
              <Rocket className="w-8 h-8 text-accent-400 mb-4" />
              <h4 className="text-lg font-bold mb-4">Client Success</h4>
              <p className="text-gray-400 text-sm leading-relaxed italic">
                "We transformed a traditional business into a digital-first eCommerce leader, increasing mobile sales by 150% in just 4 months."
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}