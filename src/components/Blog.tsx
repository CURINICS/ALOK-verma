import React from 'react';
import { Sparkles, Clock, ArrowRight, BookOpen, Tag } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/portfolioData';

interface BlogProps {
  onReadPost: (post: BlogPost) => void;
}

export const Blog: React.FC<BlogProps> = ({ onReadPost }) => {
  return (
    <section id="blog" className="py-24 relative bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Insights & Technical Dispatches</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Web Architecture & Insights
            </h2>
            <p className="text-base text-[#A1A1AA] max-w-xl">
              Deep dives on web performance, Google Core Web Vitals, conversion-focused UI design, and technical SEO.
            </p>
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => onReadPost(post)}
              className="bg-[#0D0D12] border border-white/8 hover:border-white/20 rounded-[22px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/60 cursor-pointer group"
            >
              <div>
                {/* Meta header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#12121A] text-[#00D4FF] border border-white/8">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-[#71717A] font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#00D4FF] transition-colors leading-snug mb-3 font-heading">
                  {post.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                  {post.summary}
                </p>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-white/6 flex items-center justify-between text-xs text-[#A1A1AA] group-hover:text-white transition-colors">
                <span className="font-mono text-[11px]">{post.publishedDate}</span>
                <span className="font-semibold flex items-center gap-1 text-[#00D4FF]">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
