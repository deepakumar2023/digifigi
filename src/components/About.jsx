import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, CheckCircle, Target, ShieldCheck, Zap } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-10 bg-[#08080c] relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Visual Side: Immersive Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image with Glass Border */}
            <div className="relative rounded-[2.5rem] overflow-hidden p-2 bg-gradient-to-br from-white/10 to-transparent border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Imalio Core Team"
                className="w-full h-auto rounded-[2rem] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080c]/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating Experience Card (Bento Style) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-10 -right-6 md:right-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 shadow-2xl"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-accent-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div className="text-center mt-2">
                  <div className="text-4xl font-black text-white italic">10+</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-accent-400 font-bold">Years of Mastery</div>
                </div>
              </div>
            </motion.div>

            {/* Tech Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute top-10 -left-6 bg-primary-600/90 backdrop-blur-lg rounded-2xl p-4 border border-white/20 hidden md:block"
            >
              <Zap className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>

          {/* Content Side: Strategic Narrative */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="inline-block mb-6">
              <span className="px-5 py-2 bg-primary-500/10 border border-primary-500/20 text-primary-400 rounded-full text-xs font-bold uppercase tracking-widest">
                The Imalio Ecosystem
              </span>
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-5xl md:text-6xl font-bold text-white mb-8 leading-[1.1]">
              Architecting <br />
              <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                Digital Success
              </span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-xl text-gray-400 mb-8 leading-relaxed italic border-l-4 border-accent-500 pl-6">
              "We don't just build software; we engineer competitive advantages."
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-lg text-gray-400 mb-10 leading-relaxed">
              With a decade of evolution, Imalio stands at the intersection of innovation and execution. We specialize in high-velocity software engineering, precision marketing, and elite staffing solutions designed for the modern enterprise.
            </motion.p>
            
            {/* Enhanced Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Next-Gen Scalability', icon: Target },
                { title: 'Elite Subject Experts', icon: Users },
                { title: 'Data-Driven Results', icon: Zap },
                { title: 'Enterprise Security', icon: ShieldCheck },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group-hover:bg-accent-500/20 group-hover:border-accent-500/50 transition-all">
                    <item.icon className="w-5 h-5 text-accent-400" />
                  </div>
                  <span className="text-gray-300 font-semibold group-hover:text-white transition-colors">{item.title}</span>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="mt-12">
               <button className="px-10 py-4 bg-white text-black rounded-2xl font-bold hover:bg-accent-500 hover:text-white transition-all transform hover:-translate-y-1">
                 Our Philosophy
               </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;