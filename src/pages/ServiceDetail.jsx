import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowLeft } from 'lucide-react';

const serviceData = {
  'software': {
    title: 'Enterprise Software Engineering',
    description: 'We build high-performance, scalable distributed systems using modern architecture patterns (Microservices, Serverless, Event-Driven).',
    features: ['Custom ERP/CRM Systems', 'API Economy & Integration', 'Legacy Modernization', 'Cloud-Native Development'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200'
  },
  'marketing': {
    title: 'Precision Digital Marketing',
    description: 'Data-driven growth hacking and brand positioning that converts traffic into measurable revenue through AI-driven insights.',
    features: ['AI-Powered SEO', 'Predictive Ad Targeting', 'Content Strategy', 'Conversion Rate Optimization'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200'
  }
  ,
  'mobile-apps': {
    title: 'Mobile App Design & Development',
    description: 'Designing and building engaging, high-performance mobile apps for iOS and Android with delightful UX and robust engineering.',
    features: ['Native & Cross-Platform', 'UX/UI Design', 'App Store Optimization', 'Backend & APIs'],
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1200'
  }
};

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const data = serviceData[serviceId] || serviceData['software'];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-600 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">{data.title}</h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">{data.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <CheckCircle className="w-5 h-5 text-accent-500" />
                  <span className="font-semibold text-gray-800">{f}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-600/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
export default ServiceDetail;