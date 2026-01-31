import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Facebook, Twitter, Linkedin, Instagram, ArrowRight, ShieldCheck, Globe, Zap } from 'lucide-react';
import { HashLink } from 'react-router-hash-link';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Solutions: [
      { name: 'Software Engineering', to: '/services/software' },
      { name: 'Growth Marketing', to: '/services/marketing' },
      { name: 'Mobile Innovation', to: '/services/mobile-apps' },
      { name: 'Cybersecurity and IT Compliance', to: '/services/cybersecurity' },
      { name: 'Information Security', to: '/services/info-security' },
    ],
    Company: [
      { name: 'About Mission', to: '/#about' },
      { name: 'Strategic Partners', to: '/#partners' },
      { name: 'Success Stories', to: '/#testimonials' },
      { name: 'Privacy Policy', to: '#' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-[#050508] text-white relative overflow-hidden">
      {/* Top Decorative Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group p-[1px] rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-r from-white/5 via-white/10 to-white/5"
        >
          <div className="bg-[#0a0a0f] rounded-[1.9rem] md:rounded-[2.4rem] p-6 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-10 text-center lg:text-left">
            <div className="max-w-md">
              <h3 className="text-2xl md:text-4xl font-black mb-3 md:mb-4 tracking-tight">
                Get <span className="text-accent-400">Innovation</span> Updates
              </h3>
              <p className="text-sm md:text-base text-gray-400 font-medium">
                Join 5,000+ industry leaders receiving our monthly deep-dives into modern ecosystems.
              </p>
            </div>
            
            {/* Input Container - Made responsive */}
            <div className="flex flex-col sm:flex-row w-full lg:w-auto bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md gap-2">
              <input
                type="email"
                placeholder="info@imalio.com"
                className="flex-1 px-4 py-3 md:py-4 bg-transparent focus:outline-none text-white placeholder-gray-600 font-medium text-sm md:w-64 lg:w-80"
              />
              <button className="whitespace-nowrap px-6 py-3 md:py-4 bg-white text-black rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-accent-400 hover:text-white transition-all duration-300 flex items-center justify-center gap-2">
                Subscribe
                <Zap className="w-3 h-3 md:w-4 md:h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Grid - Adjusted spans for mobile/tablet */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 border-t border-white/5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-16">
          
          {/* Brand Identity - Full width on mobile, 2 cols on desktop */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-6 md:space-y-8">
            <Link to="/" className="text-3xl md:text-4xl font-black tracking-tighter">
              IMA<span className="text-primary-500">LIO</span>
            </Link>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-sm">
              Architecting the next generation of digital resilience. We bridge the gap between complex logic and human-centric experiences.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -5 }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-accent-500/50 hover:bg-accent-500/10 transition-all"
                >
                  <social.icon className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-hover:text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links columns - 1 col on mobile, 1 col each on desktop */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-5 md:space-y-6">
              <h4 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-gray-500">{title}</h4>
              <ul className="space-y-3 md:space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <HashLink
                      smooth
                      to={link.to}
                      className="text-gray-400 hover:text-accent-400 font-bold transition-all flex items-center group text-sm md:text-base"
                    >
                      <ArrowRight className="w-0 h-4 opacity-0 group-hover:w-4 group-hover:opacity-100 group-hover:mr-2 transition-all" />
                      {link.name}
                    </HashLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact - 1 col on mobile */}
          <div className="space-y-5 md:space-y-6">
            <h4 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-gray-500">Contact</h4>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-primary-500/10 flex items-center justify-center border border-primary-500/20 group-hover:bg-primary-500 group-hover:text-white transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-gray-400 font-bold text-xs md:text-sm truncate">info@imalio.com</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-accent-500/10 flex items-center justify-center border border-accent-500/20 group-hover:bg-accent-500 group-hover:text-white transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-gray-400 font-bold text-xs md:text-sm">+91-7880958868  <br /> +91 74287 91233</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Trust & Legal - Stacks on mobile */}
      <div className="bg-white/[0.02] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <p className="text-gray-600 text-[10px] md:text-xs font-bold uppercase tracking-widest leading-loose">
            © {currentYear} IMALIO. <br className="md:hidden" /> STRATEGIC DIGITAL ENGINEERING.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-8">
            <div className="flex items-center gap-2 text-gray-600">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">AES-256 Encrypted</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Globe className="w-4 h-4" />
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">Global Node Network</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;