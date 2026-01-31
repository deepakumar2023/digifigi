import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X, ChevronDown, Rocket, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

const Navbar = ({ scrolled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimeout = useRef(null);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    setIsOpen(false);
    return () => {
      if (closeTimeout.current) clearTimeout(closeTimeout.current);
    };
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Partners', href: '/#partners' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Blog', href: '/blog' },
  ];

  const serviceItems = [
    { name: 'Software Engineering', to: '/services/software', desc: 'React, Next.js, PHP' },
    { name: 'Digital Marketing', to: '/services/marketing', desc: 'Growth & SEO' },
    { name: 'Mobile Innovation', to: '/services/mobile-apps', desc: 'Flutter Solutions' },
    { name: 'Cybersecurity & Compliance', to: '/services/cybersecurity', desc: 'Security Audits' },
    { name: 'Information Security', to: '/services/info-security', desc: 'Data Protection' },
  ];

  return (
    <>
      {/* Invisible Progress Bar at the very top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary-500 via-accent-400 to-primary-500 z-[70] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <div className="fixed top-0 w-full z-50 flex justify-center px-4 pt-6 pointer-events-none">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`pointer-events-auto flex items-center justify-between px-6 py-3 transition-all duration-500 rounded-full border shadow-2xl ${scrolled
              ? 'w-full md:w-[90%] lg:w-[80%] bg-[#0d0d14]/80 backdrop-blur-2xl border-white/10'
              : 'w-full bg-transparent border-transparent shadow-none'
            }`}
        >
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-accent-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-[15deg] transition-transform duration-300">
              <Rocket className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white">
              IMA<span className="text-primary-500">LIO</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              link.name === 'Services' ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => {
                    if (closeTimeout.current) clearTimeout(closeTimeout.current);
                    setServicesOpen(true);
                  }}
                  onMouseLeave={() => {
                    closeTimeout.current = setTimeout(() => setServicesOpen(false), 200);
                  }}
                >
                  <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white transition-colors">
                    {link.name}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                        className="absolute left-1/2 -translate-x-1/2 mt-4 w-72 bg-[#0d0d14]/95 backdrop-blur-3xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 p-2 overflow-hidden"
                      >
                        {serviceItems.map((s) => (
                          <Link
                            key={s.name}
                            to={s.to}
                            className="group flex flex-col px-5 py-4 rounded-2xl hover:bg-white/5 transition-colors"
                            onClick={() => setServicesOpen(false)}
                          >
                            <span className="text-[13px] font-black text-white group-hover:text-primary-400">{s.name}</span>
                            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tight mt-0.5">{s.desc}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <HashLink
                  smooth
                  key={link.name}
                  to={link.href}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </HashLink>
              )
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden md:block">
            <HashLink
              smooth
              to="/#contact"
              className="px-6 py-2.5 bg-white text-black text-[11px] font-black uppercase tracking-widest rounded-full hover:bg-accent-500 hover:text-white transition-all duration-300"
            >
              Get Started
            </HashLink>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-xl bg-white/5 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[60] bg-[#050508]/95 backdrop-blur-2xl flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-2xl font-black tracking-tighter text-white">IMALIO</span>
              <button onClick={() => setIsOpen(false)} className="p-3 bg-white/5 rounded-full">
                <X size={24} className="text-white" />
              </button>
            </div>

            <div className="space-y-8">
              {navLinks.map((link) => (
                <HashLink
                  smooth
                  key={link.name}
                  to={link.href}
                  className="block text-[16px] font-black text-white hover:text-primary-500 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </HashLink>
              ))}
            </div>

            {/* <div className="mt-auto">
              <HashLink
                smooth
                to="/#contact"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center py-5 bg-primary-600 text-white rounded-[2rem] font-black uppercase tracking-widest"
              >
                Let's Talk
              </HashLink>
            </div> */}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;