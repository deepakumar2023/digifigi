import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Zap, Globe } from 'lucide-react';

const Partners = () => {
  const partners = [
    { name: 'Yubai.ai', logo: 'https://imalio.com/partnerlogo/yubai.webp' },
    { name: 'Target', logo: 'https://imalio.com/partnerlogo/target.png' },
    { name: 'Aayna', logo: 'https://imalio.com/partnerlogo/aayanaa.jpg' },
    { name: 'Just Office', logo: 'https://imalio.com/partnerlogo/Just-Office-Logo.png' },
    { name: 'Unt Mart', logo: 'https://imalio.com/partnerlogo/unt-mart.png' },
    { name: 'Universal', logo: 'https://imalio.com/partnerlogo/universal.webp' },
    { name: 'Aftaab', logo: 'https://imalio.com/partnerlogo/aftaab.png' },
  ];

  // Doubling the array for a seamless infinite loop
  const doublePartners = [...partners, ...partners];

  return (
    <section id="partners" className="py-10 bg-[#050508] relative overflow-hidden">
      {/* Dynamic Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent-400 text-sm font-bold uppercase tracking-widest mb-6">
            <Globe className="w-4 h-4" />
            Global Alliances
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Trusted by <br />
            <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We collaborate with innovative companies to build high-performance ecosystems and long-term digital value.
          </p>
        </motion.div>

        {/* Infinite Marquee Logo Wall */}
        <div className="relative group py-10">
          {/* Gradient Masks for a high-end fade effect */}
          <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#050508] to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#050508] to-transparent z-20 pointer-events-none" />

          <motion.div 
            className="flex gap-12 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {doublePartners.map((partner, index) => (
              <div
                key={index}
                className="w-48 h-28 bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 flex items-center justify-center p-8 transition-all duration-500 hover:bg-white/10 hover:border-accent-500/50 group/logo"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain filter brightness-0 invert opacity-40 group-hover/logo:opacity-100 group-hover/logo:brightness-100 group-hover/logo:invert-0 transition-all duration-500"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* CTA: Strategic Partnership */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-24 text-center"
        >
          <div className="relative inline-block group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
            <button className="relative inline-flex items-center px-10 py-5 bg-[#050508] border border-white/10 text-white rounded-full font-black text-lg hover:border-transparent transition-all duration-300">
              <Handshake className="w-6 h-6 mr-3 text-accent-400" />
              Become a Strategic Partner
            </button>
          </div>
          
          <div className="mt-8 flex justify-center gap-12 grayscale opacity-40">
             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                <Zap className="w-3 h-3" /> Technical Synergy
             </div>
             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                <Zap className="w-3 h-3" /> Shared Growth
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;