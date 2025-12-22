import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { Globe, Cpu, Zap, BarChart3 } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: Globe,
      value: 500,
      label: 'Global Partnerships',
      suffix: '+',
      description: 'Serving diverse industries across international borders.'
    },
    {
      icon: Cpu,
      value: 1000,
      label: 'Deployments Scaled',
      suffix: '+',
      description: 'High-performance systems architected for resilience.'
    },
    {
      icon: Zap,
      value: 10,
      label: 'Years of Innovation',
      suffix: '+',
      description: 'A decade of evolving with the cutting edge of tech.'
    },
  ];

  const Counter = ({ value, suffix }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
      if (isInView) {
        let start = 0;
        const end = value;
        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);

        return () => clearInterval(timer);
      }
    }, [value, isInView]);

    return (
      <span ref={ref}>
        {count}{suffix}
      </span>
    );
  };

  return (
    <section className="py-10 bg-[#050508] relative overflow-hidden">
      {/* Dynamic Mesh Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-bold uppercase tracking-widest mb-6">
              <BarChart3 className="w-4 h-4" />
              Impact Analytics
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Measuring Our <br />
              <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                Digital Velocity
              </span>
            </h2>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-400 max-w-sm mb-2 italic border-l-2 border-accent-500 pl-4"
          >
            "Quantifying excellence through scalable architecture and long-term client success."
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              {/* Glass Card */}
              <div className="h-full bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/10 hover:border-accent-500/50 transition-all duration-500 shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <achievement.icon size={120} className="text-white" />
                </div>

                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-2xl mb-8 border border-white/10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    <achievement.icon className="w-8 h-8 text-accent-400" />
                  </div>
                  
                  <div className="text-6xl font-black text-white mb-4 tracking-tighter">
                    <Counter value={achievement.value} suffix={achievement.suffix} />
                  </div>
                  
                  <div className="text-xl text-white font-bold mb-3 uppercase tracking-wide">
                    {achievement.label}
                  </div>
                  
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;