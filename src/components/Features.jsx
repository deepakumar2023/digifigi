import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Cpu, Smartphone, Zap, Code2, Rocket } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Code2,
      title: 'Next-Gen Web Apps',
      description: 'Engineering high-performance storefronts and SaaS platforms with React and Next.js for sub-second speed.',
      gradient: 'from-primary-600 to-indigo-600',
    },
    {
      icon: Cpu,
      title: 'Scalable Backends',
      description: 'Architecting robust server-side logic and secure APIs powered by Node.js and enterprise PHP/Laravel.',
      gradient: 'from-accent-500 to-cyan-400',
    },
    {
      icon: Smartphone,
      title: 'Flutter Mobility',
      description: 'Crafting immersive, high-fidelity iOS and Android applications with a single-codebase Flutter engine.',
      gradient: 'from-violet-600 to-purple-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="py-10 bg-[#08080c] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent-400 text-sm font-bold uppercase tracking-widest mb-6">
            <Zap className="w-4 h-4" />
            Core Specializations
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Engineering for <br />
            <span className="bg-gradient-to-r from-primary-400 via-accent-300 to-primary-400 bg-clip-text text-transparent">
              Digital Excellence
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We bridge the gap between complex logic and stunning design using the industry's most powerful frameworks.
          </p>
        </motion.div>

        {/* Bento-Inspired Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className="relative group"
            >
              <div className="h-full bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/10 hover:border-accent-500/50 transition-all duration-500 shadow-2xl overflow-hidden flex flex-col">
                {/* Floating Glow Effect */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-primary-500 to-accent-500 opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500" />
                
                <div className={`w-20 h-20 rounded-[2rem] bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-xl`}>
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-black text-white mb-4 tracking-tight">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed text-lg mb-8 flex-grow">
                  {feature.description}
                </p>

                <div className="pt-6 border-t border-white/5">
                   <div className="flex items-center gap-2 text-accent-400 font-bold group/btn text-sm uppercase tracking-widest">
                      Our Stack
                      <Rocket className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Trust Indicators */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Latency', val: '< 1s' },
            { label: 'Uptime', val: '99.9%' },
            { label: 'Architecture', val: 'Cloud-Native' },
            { label: 'Deployment', val: 'Edge-First' }
          ].map((stat, i) => (
            <div key={i} className="px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-center">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-tighter mb-1">{stat.label}</div>
              <div className="text-sm font-black text-primary-400 tracking-widest">{stat.val}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;