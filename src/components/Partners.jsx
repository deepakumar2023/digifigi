
import { motion } from 'framer-motion';
import { Handshake, Zap, Globe } from 'lucide-react';

const Partners = () => {
  const partners = [
    { name: 'Yubai.ai', logo: 'https://yubai.ai/Logo/logo193.png' },
    { name: 'Target', logo: 'https://teprezlab.com/TEP_logo5.png' },
    { name: 'Aayna', logo: 'https://aavyna.com/aavyna-final-removebg-preview.png' },
    { name: 'Just Office', logo: 'https://justoffice.co.in/wp-content/uploads/2023/03/Just-Office-Logo.png' },
    { name: 'Unt Mart', logo: 'https://untmart.com/assets/images/1731048595unt-mart.png' },
    { name: 'Universal', logo: 'https://universalallianceexpress.com/4.png' },
    { name: 'Aftaab', logo: '/taftan_logo_3.webp' },
  ];

  // Doubling the array for a seamless infinite loop
  const doublePartners = [...partners, ...partners];

  return (

   <section id="partners" className="py-[40px] bg-[#050508] relative overflow-hidden">
  {/* Dynamic Ambient Background */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-[140px]" />
  </div>

  <div className="max-w-[1280px] mx-auto px-[16px] sm:px-[24px] lg:px-[32px] relative z-10">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-[40px]"
    >
      <div className="inline-flex items-center gap-[8px] px-[16px] py-[6px] rounded-full bg-white/5 border border-white/10 text-accent-400 text-[12px] font-bold uppercase tracking-[0.2em] mb-[24px]">
        <Globe className="w-[16px] h-[16px]" />
        Global Alliances
      </div>

      <h2 className="text-[36px] md:text-[48px] font-black text-white mb-[24px] tracking-tight leading-[1.1]">
        Trusted by <br />
        <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
          Industry Leaders
        </span>
      </h2>

      <p className="text-[18px] text-gray-400 max-w-[640px] mx-auto leading-[1.7]">
        We collaborate with innovative companies to build high-performance ecosystems and long-term digital value.
      </p>
    </motion.div>

    {/* Infinite Marquee Logo Wall */}
    {/* <div className="relative group py-[20px]"> 

      <div className="absolute inset-y-0 left-0 w-[160px] bg-gradient-to-r from-[#050508] to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-[160px] bg-gradient-to-l from-[#050508] to-transparent z-20 pointer-events-none" />

      <motion.div
        className="flex gap-[48px] w-max"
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
            className="w-[192px] h-[112px] bg-white/5 backdrop-blur-md rounded-[32px] border border-white/10 flex items-center justify-center p-[32px] transition-all duration-500 hover:bg-white/10 hover:border-accent-500/50 group/logo"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="max-w-full max-h-full object-contain filter brightness-100 invert opacity-40 group-hover/logo:opacity-100 group-hover/logo:invert-0 transition-all duration-500"
            />
          </div>
        ))}
      </motion.div>
    </div> */}


    {/* Infinite Marquee Logo Wall */}
<div className="relative group py-[20px]">
  {/* Gradient Masks */}
  <div className="absolute inset-y-0 left-0 w-[160px] bg-gradient-to-r from-[#020204] to-transparent z-20 pointer-events-none" />
  <div className="absolute inset-y-0 right-0 w-[160px] bg-gradient-to-l from-[#020204] to-transparent z-20 pointer-events-none" />

  <motion.div
    className="flex gap-[48px] w-max"
    animate={{ x: ["0%", "-50%"] }}
    transition={{
      duration: 30,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    {doublePartners.map((partner, index) => (
      <div
        key={index}
        className="w-[192px] h-[112px] 
        bg-black/40 backdrop-blur-md 
        rounded-[32px] 
        border border-white/5 
        flex items-center justify-center p-[32px] 
        transition-all duration-500 
        hover:bg-black/60 hover:border-accent-500/40 
        group/logo"
      >
        <img
          src={partner.logo}
          alt={partner.name}
          className="max-w-full max-h-full object-contain 
          filter brightness-75 invert opacity-30 
          group-hover/logo:opacity-100 
          group-hover/logo:brightness-100 
          group-hover/logo:invert-0 
          transition-all duration-500"
        />
      </div>
    ))}
  </motion.div>
</div>


   
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className="mt-[96px] text-center"
    >
      <div className="relative inline-block group">
        <div className="absolute -inset-[4px] bg-gradient-to-r from-primary-600 to-accent-500 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
        <button className="relative inline-flex items-center px-[40px] py-[20px] bg-[#050508] border border-white/10 text-white rounded-full font-black text-[18px] hover:border-transparent transition-all duration-300">
          <Handshake className="w-[24px] h-[24px] mr-[12px] text-accent-400" />
          Become a Strategic Partner
        </button>
      </div>

      <div className="mt-[32px] flex justify-center gap-[48px] grayscale opacity-40">
        <div className="flex items-center gap-[8px] text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
          <Zap className="w-[12px] h-[12px]" /> Technical Synergy
        </div>
        <div className="flex items-center gap-[8px] text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
          <Zap className="w-[12px] h-[12px]" /> Shared Growth
        </div>
      </div>
    </motion.div>
  </div>
</section>

  );
};

export default Partners;