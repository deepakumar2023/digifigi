import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, User, MessageSquare, Send, Sparkles } from 'lucide-react';

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('Success! We will reach out soon.');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="contact" className="py-10 bg-[#050508] relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
        >
          {/* Left Side: Strategic Info */}
          <div className="space-y-12">
            <motion.div variants={item}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-bold uppercase tracking-widest mb-6">
                <Sparkles className="w-4 h-4" />
                Let's Build Something
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
                Ready to <br />
                <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                  Innovate?
                </span>
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed max-w-md">
                Whether it's an eCommerce powerhouse or a custom Flutter app, our engineers are ready to architect your vision.
              </p>
            </motion.div>

            <motion.div variants={item} className="space-y-6">
              {[
                { icon: Mail, title: 'Direct Email', value: 'contact@imalio.com', color: 'text-blue-400' },
                { icon: Phone, title: 'Fast Response', value: '+1 (555) 123-4567', color: 'text-cyan-400' },
                { icon: MapPin, title: 'Global Hub', value: '123 Business Street, Tech City', color: 'text-purple-400' },
              ].map((info) => (
                <div key={info.title} className="group flex items-center gap-6 p-4 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10">
                  <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${info.color} border border-white/10 group-hover:scale-110 transition-transform`}>
                    <info.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{info.title}</div>
                    <div className="text-white text-lg font-semibold tracking-tight">{info.value}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side: High-Tech Form */}
          <motion.div variants={item} className="relative">
            {/* Glowing Border Wrapper */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              
              <div className="relative bg-[#0d0d14] border border-white/10 rounded-[2rem] p-8 md:p-10 backdrop-blur-3xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Your Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-gray-700"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Your Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-gray-700"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Project Details</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-600" />
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell us about your tech stack and goals..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-gray-700"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'Sending...'}
                    className="w-full group relative flex items-center justify-center gap-3 bg-white text-black font-black uppercase tracking-widest py-5 rounded-xl hover:bg-accent-400 hover:text-white transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10">
                      {status === 'Sending...' ? 'Transmitting...' : 'Send Discovery Brief'}
                    </span>
                    <Send className="relative z-10 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    
                    {/* Animated Button Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>

                  {status && (
                    <motion.p 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      className="text-center text-accent-400 font-bold text-sm italic"
                    >
                      {status}
                    </motion.p>
                  )}
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}