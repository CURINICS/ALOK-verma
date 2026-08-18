import React, { useState } from 'react';
import { 
  Sparkles, 
  Code2, 
  Palette, 
  Zap, 
  Layers, 
  CheckCircle2, 
  Cpu, 
  Gauge, 
  Check
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);

  const activeCategory = SKILL_CATEGORIES[activeCategoryIndex];

  return (
    <section id="skills" className="py-24 relative bg-[#050505] border-t border-white/5">
      {/* Glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-[#7C3AED]/10 blur-[130px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Skills & Architecture Stack
          </h2>
          <p className="text-base text-[#A1A1AA]">
            Engineered with modern, production-tested technologies for maximum reliability, accessibility, and speed.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-lg shadow-[#7C3AED]/25 scale-[1.02]'
                    : 'bg-[#0D0D12] text-[#A1A1AA] hover:text-white border border-white/8 hover:bg-[#12121A]'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Active Category Skills Grid */}
        <div className="bg-[#0D0D12] border border-white/8 rounded-[22px] p-6 sm:p-10 mb-16 relative overflow-hidden">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/8 pb-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">{activeCategory.title}</h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA]">{activeCategory.description}</p>
            </div>
            <div className="text-xs font-mono text-[#00D4FF] bg-[#12121A] px-3 py-1.5 rounded-lg border border-white/8">
              Target Benchmark: 100/100 Quality
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeCategory.skills.map((skill, sIdx) => (
              <div
                key={sIdx}
                className="bg-[#12121A] border border-white/6 hover:border-white/15 rounded-xl p-5 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#00D4FF] group-hover:bg-[#7C3AED] group-hover:text-white transition-colors">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                        {skill.name}
                      </div>
                      <div className="text-[11px] text-[#71717A] font-mono">
                        {skill.experience} of production experience
                      </div>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-bold text-emerald-400">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-[#050505] rounded-full overflow-hidden p-0.5 border border-white/6">
                  <div
                    className="h-full bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#00D4FF] rounded-full transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Technology Stack Marquee/Grid */}
        <div className="text-center">
          <div className="text-xs font-mono uppercase tracking-widest text-[#71717A] mb-6">
            Technologies & Frameworks I Build With
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto">
            {[
              'React 19',
              'Next.js 15',
              'TypeScript',
              'Tailwind CSS v4',
              'Vite',
              'Framer Motion',
              'Node.js & Express',
              'REST & GraphQL',
              'HTML5 Semantic',
              'Google Lighthouse',
              'Figma',
              'Cloudflare Edge',
              'Vercel',
              'PostgreSQL',
              'Sanity CMS',
              'Stripe API'
            ].map((tech, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-xl bg-[#0D0D12] hover:bg-[#151522] border border-white/8 hover:border-white/20 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-sm cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
