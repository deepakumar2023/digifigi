import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  BookmarkPlus,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

const BASE_URL = "https://backend.imalio.com";

export default function BlogDetail() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ============================
    // FETCH SINGLE BLOG
    // ============================
    fetch(`${BASE_URL}/blogs-api.php?id=${id}`)
      .then((res) => res.json())
      .then((res) => {
        // API array return karta hai → first object lo
        setBlog(res?.data?.[0] || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    // ============================
    // FETCH RELATED BLOGS
    // ============================
    fetch(`${BASE_URL}/blogs-api.php`)
      .then((res) => res.json())
      .then((res) => {
        const filtered = res?.filter(
          (post) => String(post.id) !== String(id)
        );
        setRelatedBlogs(filtered?.slice(0, 3));
      });
  }, [id]);

  // ============================
  // LOADING STATE
  // ============================
  if (loading) {
    return (
      <div className="min-h-screen bg-[#050508] text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // ============================
  // NOT FOUND
  // ============================
  if (!blog) {
    return (
      <div className="min-h-screen bg-[#050508] text-white flex flex-col items-center justify-center">
        <p className="text-[24px] mb-[24px]">Blog not found</p>
        <Link
          to="/blog"
          className="flex items-center gap-[8px] text-accent-400 uppercase tracking-widest text-[12px]"
        >
          <ArrowLeft className="w-[16px] h-[16px]" />
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050508] text-white">
      {/* BACKGROUND GLOW */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-[16px] sm:px-[24px] pt-[120px] pb-[20px]">
        {/* BACK BUTTON */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-[8px] text-gray-400 uppercase tracking-widest text-[12px] mb-[40px]"
        >
          <ArrowLeft className="w-[16px] h-[16px]" />
          Back to Blog
        </Link>

        {/* HEADER */}
        <div className="mb-[40px]">
          <div className="flex gap-[16px] mb-[20px]">
            <span className="px-[16px] py-[6px] bg-primary-600 rounded-full text-[11px] font-bold uppercase">
              {blog.category || "General"}
            </span>

            <span className="flex items-center gap-[6px] text-gray-400 text-[11px] uppercase">
              <Clock className="w-[14px] h-[14px]" />
              5 min read
            </span>
          </div>

          <h1 className="text-[32px] sm:text-[44px] font-black leading-[1.2] mb-[24px]">
            {blog.title}
          </h1>

          <div className="flex items-center gap-[16px]">
            <div className="w-[56px] h-[56px] rounded-full bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center font-black text-[20px]">
              {blog.author?.charAt(0) || "I"}
            </div>

            <div>
              <p className="text-[13px] font-bold uppercase">
                {blog.author || "Imalio Team"}
              </p>

              <p className="flex items-center gap-[6px] text-gray-400 text-[11px]">
                <Calendar className="w-[12px] h-[12px]" />
                {blog.created_at &&
                  new Date(
                    blog.created_at.replace(" ", "T")
                  ).toDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE */}
        {blog.image && (
          <img
            src={`${BASE_URL}/${blog.image}`}
            alt={blog.title}
            className="w-full h-[420px] object-cover rounded-[24px] mb-[48px] border border-white/10"
          />
        )}

        {/* CONTENT (HTML SAFE RENDER) */}
        <div
          className="prose prose-invert max-w-none text-gray-300 leading-[1.8]"
          dangerouslySetInnerHTML={{ __html: blog.description }}
        />

        {/* ACTION BUTTONS */}
        <div className="flex gap-[12px] mt-[40px]">
          <button className="flex items-center gap-[6px] px-[16px] py-[10px] bg-white/5 border border-white/10 rounded-lg text-[12px] uppercase">
            <Share2 className="w-[14px] h-[14px]" />
            Share
          </button>

          <button className="flex items-center gap-[6px] px-[16px] py-[10px] bg-white/5 border border-white/10 rounded-lg text-[12px] uppercase">
            <BookmarkPlus className="w-[14px] h-[14px]" />
            Save
          </button>
        </div>

        {/* RELATED BLOGS */}
        {relatedBlogs.length > 0 && (
          <div className="mt-[80px]">
            <h3 className="text-[28px] font-black mb-[32px]">
              Related Articles
            </h3>

            <div className="grid md:grid-cols-3 gap-[24px]">
              {relatedBlogs.map((post) => (
                <Link key={post.id} to={`/blog/${post.id}`}>
                  <div className="bg-white/5 border border-white/10 rounded-[24px] overflow-hidden hover:border-primary-500/50 transition">
                    {post.image && (
                      <img
                        src={`${BASE_URL}/${post.image}`}
                        alt={post.title}
                        className="h-[180px] w-full object-cover"
                      />
                    )}

                    <div className="p-[16px]">
                      <h4 className="text-[16px] font-bold mb-[6px] line-clamp-2">
                        {post.title}
                      </h4>

                      <p className="text-gray-400 text-[13px] line-clamp-2">
                        {post.description?.replace(/<[^>]+>/g, "")}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
