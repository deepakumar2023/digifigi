import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag, Terminal, Search, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const posts = [
  {
    id: 1,
    title: "Optimizing Next.js for Core Web Vitals",
    excerpt: "Deep dive into Server Components and Streaming for sub-second LCP scores in enterprise eCommerce.",
    category: "Engineering",
    date: "Dec 20, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=800&q=80",
    gradient: "from-blue-600 to-indigo-500"
  },
  {
    id: 2,
    title: "Flutter vs Native: The 2025 Performance Benchmark",
    excerpt: "Analyzing the Impeller engine impact on rendering performance for high-fidelity mobile logic.",
    category: "Mobile",
    date: "Dec 15, 2024",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80",
    gradient: "from-cyan-600 to-teal-500"
  },
  {
    id: 3,
    title: "Scaling Node.js Beyond 100k Concurrent Users",
    excerpt: "Implementing event-driven architecture and horizontal scaling for high-traffic PHP-hybrid systems.",
    category: "Backend",
    date: "Dec 10, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?w=800&q=80",
    gradient: "from-purple-600 to-violet-500"
  }
];

export default function Blog() {

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://backend.imalio.com/blogs-api.php")
      .then((response) => response.json())
      .then((data) => {
        setBlogs(data?.data);   // state me store
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }



  // console.log(blogs,"what is datav")


  const stripHtml = (html) => {
    return html?.replace(/<[^>]*>?/gm, "");
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white selection:bg-accent-500 selection:text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-accent-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Terminal className="w-4 h-4" />
              Digital Journal
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-none">
              Compiling <br />
              <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                Tech Intelligence
              </span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed font-medium">
              Architectural insights, engineering breakthroughs, and strategic growth from the Imalio labs.
            </p>
          </div>

          {/* Search Bar - Modern Glass style */}
          <div className="w-full lg:w-80 group">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-accent-400 transition-colors" />
              <input
                type="text"
                placeholder="Search index..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-mono text-sm"
              />
            </div>
          </div>
        </motion.div>

        {/* Featured Post (Bento Large) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="group relative h-[500px] mb-12 rounded-[3rem] overflow-hidden border border-white/10"
        >
          <img
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
            alt="Featured"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="px-4 py-1.5 bg-primary-600 rounded-full text-xs font-black uppercase tracking-widest">Editor's Pick</span>
              <span className="text-gray-400 flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                <Clock className="w-4 h-4" /> 15 MIN READ
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight group-hover:text-primary-400 transition-colors">
              The Rise of AI-First Software Architecture
            </h2>
            <Link to="/blog/featured" className="inline-flex items-center gap-3 py-4 px-8 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-accent-400 hover:text-white transition-all">
              Execute Read <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs && blogs.length > 0 ? blogs?.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="flex flex-col h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-primary-500/50 transition-all duration-500 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={`https://backend.imalio.com/${post.image}`}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-indigo-500/20" />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-black uppercase tracking-[0.2em]">
                    {post.category || "Engineering"}
                  </span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-gray-500 text-[10px] font-black uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {post.date || "Jan 19, 2025"}</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {post.readTime || "5 min read"}</span>
                </div>

                <h3 className="text-2xl font-black mb-4 leading-tight group-hover:text-primary-400 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-400 leading-relaxed text-[14px] mb-[32px] flex-grow">
                  {stripHtml(post.description)}
                </p>

                <div className="pt-6 border-t border-white/5">
                  <Link to={`/blog/${post.id}`} className="flex items-center gap-2 text-accent-400 font-black uppercase tracking-[0.2em] text-[10px] group/btn">
                    Read Script
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          )) : (
            <div className="col-span-full text-center py-16">
              <p className="text-gray-400 text-lg">No blog posts available</p>
            </div>
          )}
        </div>

        {/* Newsletter / CTA for Blog */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 rounded-[3.5rem] bg-gradient-to-br from-primary-600/10 to-accent-600/10 border border-white/5 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Zap className="w-32 h-32" />
          </div>
          <h4 className="text-3xl font-black mb-4 tracking-tight">Stay Connected to the Source</h4>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">Get technical documentation and growth strategies delivered once a month. No spam, just logic.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <input type="email" placeholder="email@company.com" className="bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary-500 w-full sm:w-80" />
            <button className="bg-white text-black px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-accent-400 hover:text-white transition-all">Join Network</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}