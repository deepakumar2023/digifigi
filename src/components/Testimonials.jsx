import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, MessageSquare, CheckCircle2 } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Mohit',
      location: 'India',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80',
      rating: 5,
      text: "The digital marketing strategies implemented by Imalio significantly boosted our online presence and sales. Their professionalism and expertise are unmatched. We couldn't be happier!",
    },
    {
      name: 'Sarah',
      location: 'UAE',
      role: 'Tech Lead',
      image: 'https://images.unsplash.com/photo-1496065187959-7f07b8353c55?w=400&q=80',
      rating: 5,
      text: 'Imalio delivered outstanding software solutions that exceeded our expectations. The Next.js architecture they built is incredibly fast and scalable. Highly recommended!',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="testimonials" className="py-10 bg-[#050508] relative overflow-hidden">
      {/* Immersive Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-500/10 rounded-full blur-[100px] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent-400 text-sm font-bold uppercase tracking-widest mb-6">
            <MessageSquare className="w-4 h-4" />
            Social Validation
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Client <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">Perspectives</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Real feedback from global partners who have scaled their digital ecosystems with Imalio engineering.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="h-full bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/10 hover:border-primary-500/50 transition-all duration-500 shadow-2xl flex flex-col">
                
                {/* Top Row: Stars and Quote */}
                <div className="flex justify-between items-start mb-8">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent-400 text-accent-400" />
                    ))}
                  </div>
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                    <Quote className="w-6 h-6 text-primary-400" />
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-300 text-xl leading-relaxed mb-10 italic font-medium flex-grow">
                  "{testimonial.text}"
                </p>

                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-white/10 to-transparent mb-8" />

                {/* Author Info */}
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl p-1 bg-gradient-to-br from-primary-500 to-accent-500">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full rounded-xl object-cover border-2 border-[#050508]"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-green-500 p-1 rounded-full border-4 border-[#050508]">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="font-black text-white text-xl tracking-tight">{testimonial.name}</div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm font-bold uppercase tracking-widest">
                      <span>{testimonial.role}</span>
                      <span className="w-1 h-1 bg-gray-700 rounded-full" />
                      <span className="text-accent-500/80">{testimonial.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Accent for Hover */}
              <div className="absolute -inset-px bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 flex flex-wrap justify-center gap-8 opacity-40 grayscale"
        >
          <span className="text-white font-black text-sm uppercase tracking-[0.3em]">Verified Excellence</span>
          <span className="text-white font-black text-sm uppercase tracking-[0.3em]">Global Reach</span>
          <span className="text-white font-black text-sm uppercase tracking-[0.3em]">Scalable Impact</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;