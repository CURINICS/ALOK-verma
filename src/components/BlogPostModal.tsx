import React from 'react';
import { X, Clock, Calendar, ArrowLeft, Share2, Sparkles, BookOpen } from 'lucide-react';
import { BlogPost } from '../data/portfolioData';

interface BlogPostModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onStartProject: () => void;
}

export const BlogPostModal: React.FC<BlogPostModalProps> = ({
  post,
  onClose,
  onStartProject
}) => {
  if (!post) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Article link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0D0D12] border border-white/15 rounded-[22px] w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#12121A] border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#7C3AED]/20 text-[#00D4FF] border border-[#7C3AED]/30">
              {post.category}
            </span>
            <span className="text-xs text-[#71717A]">•</span>
            <span className="text-xs text-[#A1A1AA] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
              title="Share article"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 text-left">
          
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 pb-6 border-b border-white/8">
            <div className="w-10 h-10 rounded-full bg-[#7C3AED] flex items-center justify-center font-mono text-xs font-bold text-white">
              {post.author.avatar}
            </div>
            <div>
              <div className="text-xs font-bold text-white">{post.author.name}</div>
              <div className="text-[11px] text-[#A1A1AA]">{post.author.role} • {post.publishedDate}</div>
            </div>
          </div>

          {/* Render article paragraphs */}
          <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            {post.content.map((paragraph, pIdx) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={pIdx} className="text-lg sm:text-xl font-bold text-white font-heading pt-4 text-[#00D4FF]">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              return (
                <p key={pIdx}>
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-white/8 flex flex-wrap gap-2">
            {post.tags.map((t, idx) => (
              <span key={idx} className="text-xs font-mono bg-[#12121A] text-[#A1A1AA] px-3 py-1 rounded-lg border border-white/6">
                #{t}
              </span>
            ))}
          </div>

          {/* Callout box */}
          <div className="bg-gradient-to-r from-[#12121A] via-[#181824] to-[#12121A] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                Want to apply these optimizations to your website?
              </h4>
              <p className="text-xs text-[#A1A1AA]">
                Let's discuss a technical speed and conversion overhaul for your product.
              </p>
            </div>

            <button
              onClick={() => {
                onClose();
                onStartProject();
              }}
              className="px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold whitespace-nowrap shadow-md shadow-[#7C3AED]/25"
            >
              Book Strategy Session
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
