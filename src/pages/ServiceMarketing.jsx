import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle, ArrowLeft, BarChart3, Target,
  Search, MousePointer2, Megaphone, TrendingUp,
  PieChart, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'AI-Powered SEO', desc: 'Neural-network driven search optimization.' },
  { title: 'Predictive Ad Targeting', desc: 'ML models that anticipate user behavior.' },
  { title: 'Content Strategy', desc: 'High-authority narrative architecture.' },
  { title: 'Conversion Rate Optimization', desc: 'Statistical A/B testing and funnel refinement.' },
];

export default function ServiceMarketing() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#08080c] text-white selection:bg-primary-500 selection:text-white">
      {/* Immersive Background Particles (CSS Radial Gradients) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[130px] opacity-50" />
        <div className="absolute bottom-[-5%] right-[10%] w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[120px] opacity-40" />
      </div>

      <div className="relative pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <Link to="/" className="group inline-flex items-center text-gray-500 hover:text-primary-400 mb-12 transition-all">
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Innovation Hub
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-10">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Growth Engineering
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              Precision <br />
              <span className="bg-gradient-to-r from-primary-400 via-accent-300 to-primary-400 bg-clip-text text-transparent">
                Digital Marketing
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Converting raw traffic into high-velocity revenue. We combine creative intelligence with predictive automation to master customer acquisition.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-2xl font-bold hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.4)] transition-all">
                Audit My Growth
              </a>
              <div className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-semibold text-gray-300">Live Optimization Active</span>
              </div>
            </div>
          </motion.div>

          {/* Marketing Data Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="bg-white/5 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-white/10 shadow-2xl">
              <div className="flex justify-between items-end mb-5">
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Revenue Growth</p>
                  <p className="text-3xl font-bold text-white">+312%</p>
                </div>
                <TrendingUp className="text-primary-400 w-10 h-10" />
              </div>

              {/* Animated Chart Bars */}
              <div className="flex items-end gap-3 h-32">
                {[40, 70, 45, 90, 65, 100, 85].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.1, duration: 1 }}
                    className="flex-1 bg-gradient-to-t from-primary-600 to-accent-400 rounded-t-lg opacity-80"
                  />
                ))}
              </div>
            </div>

            {/* Floating KPI Badge */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 6 }}
              className="absolute -top-6 -right-6 p-6 bg-[#1a1a24] border border-white/10 rounded-3xl shadow-2xl"
            >
              <div className="text-xs text-gray-500 mb-1">CPA Reduction</div>
              <div className="text-2xl font-black text-accent-400">45% ↓</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Feature Bento Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {features.map((f, i) => (
            <motion.div key={i} variants={item} className="group p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/[0.08] transition-all">
              <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <CheckCircle className="w-6 h-6 text-primary-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>



        {/* <div>

          <h3>IMALIO: Your Premier Digital Marketing Agency in India – Driving Growth, Delivering Results</h3>

          <p>At IMALIO, we don't just manage campaigns; we drive measurable growth. As a top digital marketing agency in India, our team of passionate experts leverages cutting-edge tools and strategies to deliver exceptional results that propel your business forward. We are your dedicated partners in success, committed to achieving your most ambitious goals.</p>

          <h3>Why Your Digital Presence Matters More Than Ever</h3>

          <p>In today's connected world, a powerful digital footprint is non-negotiable. Consider this: a remarkable 71% of consumers are likely to recommend a brand to their friends and family after a positive social media experience. This is the kind of impactful connection we build for your business—creating not just customers, but brand advocates.
            Furthermore, with 90% of searchers still undecided on a brand when they begin their online search, there's a massive opportunity to capture attention and influence decisions right at the moment of intent. That’s where our expertise becomes your competitive edge.
          </p>


          <h3>Our Comprehensive Digital Marketing Services</h3>

          <p>As a leading performance marketing agency, IMALIO offers a full spectrum of services designed to create a cohesive and powerful online strategy. We understand that, according to industry leaders, 61% of marketers see SEO and organic growth as their top priority. That’s why our solutions are built on a foundation of sustainable growth.
            Our core services include:
            Search Engine Optimization (SEO): We craft data-driven SEO strategies to boost your organic visibility and attract high-quality traffic that is ready to convert.
            Pay-Per-Click (PPC) Advertising: From Google Ads to social media advertising, we create and optimize PPC campaigns that deliver maximum ROI and immediate impact.
            Social Media Marketing: We build and engage your community across all relevant platforms, turning followers into loyal customers.
            Content Marketing: Our team tells your brand's story through compelling content that educates, engages, and drives action.
            Web Design & Development: Your website is your digital storefront. We build fast, responsive, and conversion-focused websites that provide an exceptional user experience.
            Beyond these, we also specialize in:
            Brand Reputation Management, Mobile App Development, App Store Optimization </p>

          <h3>
            Our Proven Track Record of Success
          </h3>


          <p>At IMALIO, our strategies are proven by results. We are proud to have delivered tangible outcomes for our clients across the globe:
            4.98 Million Leads Generated
            3.58 Million Qualified Calls Driven
            $2.45 Billion in Client Revenue Accelerated
            Serving over 28 countries worldwide, including the USA, UK, Canada, and Australia, we have the experience and insight to scale your business internationally.
          </p>

          <h3>Your Goals, Our Strategy: A Truly Bespoke Partnership</h3>
          <p>We believe there is no one-size-fits-all solution in digital marketing. Every strategy we build is personalized to align perfectly with your unique business objectives—whether you're focused on driving direct sales, enhancing brand awareness, or expanding into new markets.
            Our process begins with understanding your needs. We listen, we analyze, and then we develop a successful, tailored digital marketing plan that helps you reach your goals efficiently and effectively.
          </p>

          <h1>Ready to Take Your Business to the Next Level?</h1>
          <p>Our experts are here to provide you with the strategic advice and powerful resources needed to boost sales and enhance your brand awareness.
            Stop leaving your growth to chance. Partner with India's top digital marketing company.
            Get ahead. Get IMALIO.
            [Contact Us Today for a Free Consultation]  (This would be a clickable button on your website)
          </p>


          <h3>Why Your Business Needs Digital Marketing Services
          </h3>

          <p>


            In today's market, a digital presence isn't optional—it's essential. Digital marketing is the key to unlocking wider reach, deploying data-driven strategies, and building meaningful customer relationships. Without it, you risk falling behind.
            If you haven't partnered with a top performance marketing agency, your business could be missing significant growth opportunities. Here’s what you might be lacking:
            A Loss of Potential Customers: Without a targeted online strategy, you're invisible to the vast majority of your potential buyers.
            Limited Reach and Engagement: Your business remains confined to a local or limited audience, missing chances to connect and grow.
            Competitors Gaining Ground: While you stand still, your competitors are using digital tools to capture market share and continue their progress.
            A Lack of an Actionable Plan: Without a clear, data-backed strategy, marketing efforts become guesswork, yielding inconsistent results.
            Lower Conversion Rates: Even with website traffic, a lack of optimization leads to missed sales and lost opportunities.
            No Expert Guidance: Navigating the digital landscape alone is complex. Without expertise, you waste time and resources on tactics that don't work.

          </p>
        </div> */}

<div className="font-sans mx-auto px-[16px] sm:px-[24px] lg:px-[8px] py-[4px] space-y-[48px] text-white mb-[40px]">

  {/* Hero Section */}
  <section className="space-y-[16px]">
    <h1 className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold leading-[1.25]">
      Your Premier Digital Marketing Agency in India – Driving Growth, Delivering Results
    </h1>
    <p className="text-[15px] sm:text-[16px] leading-[1.7] text-white">
      At IMALIO, we don't just manage campaigns; we drive measurable growth. As a top digital marketing agency in India, our team of passionate experts leverages cutting-edge tools and strategies to deliver exceptional results that propel your business forward.
    </p>
  </section>

  {/* Importance Section */}
  <section className="space-y-[16px]">
    <h2 className="text-[20px] sm:text-[24px] font-semibold">
      Why Your Digital Presence Matters More Than Ever
    </h2>
    <p className="text-[15px] sm:text-[16px] leading-[1.7] text-white">
      In today's connected world, a powerful digital footprint is non-negotiable.
      <br /><br />
      <strong>71%</strong> of consumers are likely to recommend a brand after a positive social media experience, and <strong>90%</strong> of users are undecided when they begin their online search.
      <br /><br />
      We help you capture attention at the exact moment of intent.
    </p>
  </section>

  {/* Services */}
  <section className="space-y-[24px]">
    <h2 className="text-[20px] sm:text-[24px] font-semibold text-white">
      Our Comprehensive Digital Marketing Services
    </h2>

    <p className="text-[15px] sm:text-[16px] text-white">
      IMALIO delivers performance-driven solutions built on sustainable growth.
    </p>

    <ul className="grid sm:grid-cols-2 gap-[16px] text-[14px] sm:text-[16px] text-white">
      <li>✅ <strong>SEO:</strong> Data-driven strategies for organic growth</li>
      <li>✅ <strong>PPC Advertising:</strong> High-ROI Google & Social Ads</li>
      <li>✅ <strong>Social Media Marketing:</strong> Community → Conversions</li>
      <li>✅ <strong>Content Marketing:</strong> Stories that sell</li>
      <li>✅ <strong>Web Design & Development:</strong> Fast & conversion-focused</li>
      <li>✅ <strong>Brand Reputation & App Optimization</strong></li>
    </ul>
  </section>

  {/* Results */}
  <section className="space-y-[24px] p-[24px] sm:p-[32px] rounded-[16px] text-white">
    <h2 className="text-[20px] sm:text-[24px] font-semibold text-white">
      Our Proven Track Record of Success
    </h2>

    <div className="grid sm:grid-cols-3 gap-[24px] text-center">
      <div>
        <p className="text-[28px] font-bold text-indigo-600">4.98M+</p>
        <p className="text-[14px] text-white">Leads Generated</p>
      </div>
      <div>
        <p className="text-[28px] font-bold text-indigo-600">3.58M+</p>
        <p className="text-[14px] text-white">Qualified Calls</p>
      </div>
      <div>
        <p className="text-[28px] font-bold text-indigo-600">$2.45B</p>
        <p className="text-[14px] text-white">Client Revenue</p>
      </div>
    </div>

    <p className="text-[15px] sm:text-[16px] text-white">
      Serving clients in 28+ countries including the USA, UK, Canada, and Australia.
    </p>
  </section>

  {/* Strategy */}
  <section className="space-y-[16px]">
    <h2 className="text-[20px] sm:text-[24px] font-semibold text-white">
      Your Goals, Our Strategy
    </h2>
    <p className="text-[15px] sm:text-[16px] text-white">
      No templates. No shortcuts. Every strategy is custom-built around your business objectives—sales, awareness, or global expansion.
    </p>
  </section>

  {/* CTA */}
  <section className="text-center space-y-[24px] text-white p-[32px] rounded-[16px]">
    <h2 className="text-[26px] sm:text-[32px] font-bold">
      Ready to Take Your Business to the Next Level?
    </h2>
    <p className="text-[15px] sm:text-[16px]">
      Partner with India’s top digital marketing company and unlock unstoppable growth.
    </p>

    <button className="inline-block bg-white text-indigo-600 font-semibold text-[15px] px-[32px] py-[12px] rounded-full hover:bg-gray-100 transition">
      Contact Us for Free Consultation
    </button>
  </section>

</div>


        {/* Deliverables & Strategy Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 p-12 rounded-[3.5rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-12 flex items-center gap-4">
                <Target className="w-8 h-8 text-primary-400" />
                Growth Deliverables
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary-400 font-bold border border-white/10">1</div>
                    <div>
                      <h4 className="font-bold mb-1">Full-Funnel Acquisition</h4>
                      <p className="text-sm text-gray-500">Mapping the entire user journey from first touch to loyal advocate.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary-400 font-bold border border-white/10">2</div>
                    <div>
                      <h4 className="font-bold mb-1">Performance Media</h4>
                      <p className="text-sm text-gray-500">Aggressive scale across Meta, Google, and Programmatic networks.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary-400 font-bold border border-white/10">3</div>
                    <div>
                      <h4 className="font-bold mb-1">Creative Analytics</h4>
                      <p className="text-sm text-gray-500">Designing assets based on performance data and psychological triggers.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary-400 font-bold border border-white/10">4</div>
                    <div>
                      <h4 className="font-bold mb-1">Growth Loops</h4>
                      <p className="text-sm text-gray-500">Building self-sustaining systems for viral and referral expansion.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="p-10 rounded-[3.5rem] bg-white/5 border border-white/10">
              <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MousePointer2 className="w-5 h-5 text-accent-400" />
                The Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {['GA4', 'BigQuery', 'Meta Ads', 'HubSpot', 'Segment', 'Optimizely'].map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-xl text-xs font-semibold text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-10 rounded-[3.5rem] bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-primary-500/20 group hover:bg-primary-600/30 transition-colors">
              <PieChart className="w-8 h-8 text-primary-400 mb-4" />
              <h4 className="text-xl font-bold mb-3">SaaS Case Study</h4>
              <p className="text-sm text-gray-400 leading-relaxed italic">
                "Drove a 3x increase in qualified leads while simultaneously reducing CPA by 45% through aggressive A/B testing and audience modeling."
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}