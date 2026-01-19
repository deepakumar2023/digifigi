import React from 'react';
import { motion } from 'framer-motion';
import { Code, Megaphone, Smartphone, ArrowRight, Zap, Globe, Cpu, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Web & Software Engineering Solutions',
      description: 'Architecting scalable Next.js and React ecosystems powered by robust Node.js and PHP backends.',
      image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?w=600&q=80',
      gradient: 'from-indigo-600 to-blue-500',
      tag: 'Full-Stack',
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Data-driven acquisition strategies utilizing AI-powered SEO and predictive audience modeling.',
      image: 'https://images.unsplash.com/photo-1568952433726-3896e3881c65?w=600&q=80',
      gradient: 'from-violet-600 to-purple-500',
      tag: 'Performance',
    },
    {
      icon: Smartphone,
      title: 'Mobile Innovation',
      description: 'Crafting immersive cross-platform mobile experiences using the high-performance Flutter engine.',
      image: 'https://images.unsplash.com/photo-1579403124614-197f69d8187b?w=600&q=80',
      gradient: 'from-cyan-600 to-teal-500',
      tag: 'Cross-Platform',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <section id="services" className="py-10 bg-[#08080c] relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            Our Capabilities
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Solutions for the <br />
            <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
              Modern Enterprise
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We bridge the gap between complex engineering and seamless user experiences. 
            Explore our specialized tech verticals.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -12 }}
              className="group relative"
            >
              <div className="h-full bg-white/5 backdrop-blur-xl rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500 border border-white/10 flex flex-col hover:border-primary-500/50">
                {/* Visual Header */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-40 group-hover:opacity-20 transition-opacity duration-500`}></div>
                  
                  {/* Floating Icon Card */}
                  <div className="absolute top-8 left-8">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/30 shadow-2xl">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Tag */}
                  <div className="absolute bottom-6 left-8">
                    <span className="px-4 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest border border-white/10">
                      {service.tag}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-10 flex-grow flex flex-col">
                  <h3 className="text-2xl font-black text-white mb-4 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                    {service.description}
                  </p>
                  
                  <div className="pt-6 border-t border-white/5">
                    <Link 
                      to={index === 0 ? '/services/software' : index === 1 ? '/services/marketing' : '/services/mobile-apps'} 
                      className="inline-flex items-center gap-2 text-accent-400 font-bold hover:text-accent-300 transition-colors"
                    >
                      Explore Deep-Tech
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Secondary Vertical Info (Modern Bento Touch) */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Uptime', val: '99.9%', icon: Globe },
            { label: 'Architecture', icon: Cpu, val: 'Serverless' },
            { label: 'Optimization', icon: Zap, val: 'Performance' },
            { label: 'Security', icon: ShieldCheck, val: 'Enterprise' }
          ].map((stat, i) => (
            <div key={i} className="p-8 bg-white/5 border border-white/5 rounded-[2rem] text-center backdrop-blur-sm">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{stat.label}</div>
              <div className="text-xl font-black text-primary-400 tracking-tighter">{stat.val}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;