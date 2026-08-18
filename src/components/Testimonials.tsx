import React from 'react';
import { Sparkles, Star, Quote, CheckCircle2, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

interface TestimonialsProps {
  onStartProject: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onStartProject }) => {
  return (
    <section id="testimonials" className="py-24 relative bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Client Feedback & Impact</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            What Founders Say
          </h2>
          <p className="text-base text-[#A1A1AA]">
            Real feedback and verified commercial results from founders, directors, and design leaders.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#0D0D12] border border-white/8 hover:border-white/20 rounded-[22px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-black/60 group"
            >
              <div>
                {/* Stars and Result Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    {t.result}
                  </span>
                </div>

                {/* Content Quote */}
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 italic">
                  "{t.content}"
                </p>
              </div>

              {/* Author Bio */}
              <div className="flex items-center justify-between pt-4 border-t border-white/8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] p-[1.5px]">
                    <div className="w-full h-full bg-[#12121A] rounded-full flex items-center justify-center font-mono text-xs font-bold text-white">
                      {t.avatar}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    <div className="text-xs text-[#A1A1AA]">{t.role}, <span className="text-zinc-200">{t.company}</span></div>
                  </div>
                </div>

                <div className="text-[11px] font-mono text-[#71717A] hidden sm:block">
                  {t.projectType}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-[#0D0D12] border border-white/8 rounded-2xl p-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>100% On-Time Delivery</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Strict NDA Protection</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>30-Day Post Launch QA</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Direct Dev Access</span>
          </div>
        </div>

      </div>
    </section>
  );
};
