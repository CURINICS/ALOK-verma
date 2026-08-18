import React from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  Cpu, 
  Zap, 
  Target, 
  Layers, 
  Award,
  ArrowRight,
  MonitorSmartphone,
  Workflow
} from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

interface AboutProps {
  onExploreWork: () => void;
  onContactClick: () => void;
}

export const About: React.FC<AboutProps> = ({ onExploreWork, onContactClick }) => {
  const highlights = [
    { title: "Modern Website Development", desc: "Clean component architecture using React 19, TypeScript, and modern CSS." },
    { title: "Premium UI/UX Design", desc: "Distinct visual hierarchy, typographic restraint, and smooth micro-interactions." },
    { title: "100% Responsive & Accessible", desc: "Flawless rendering on mobile, tablet, desktop, and 4K viewports." },
    { title: "Sub-Second Performance", desc: "Optimized Core Web Vitals (LCP, FID, CLS) targeting 100/100 Lighthouse." },
    { title: "SEO-Friendly & Semantic Structure", desc: "Structured JSON-LD schema, clean meta tags, and open graph protocols." },
    { title: "Rapid, Reliable Execution", desc: "Transparent milestones, iterative updates, and guaranteed delivery dates." }
  ];

  const stats = [
    { value: PORTFOLIO_INFO.projectsDelivered, label: "Projects Shipped", sub: "Worldwide" },
    { value: PORTFOLIO_INFO.experienceYears, label: "Years Experience", sub: "Web Engineering" },
    { value: PORTFOLIO_INFO.clientSatisfaction, label: "Client Satisfaction", sub: "5-Star Rating" },
    { value: PORTFOLIO_INFO.averageLighthouse, label: "Avg Lighthouse", sub: "Top 1% Speed" }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Alok Verma</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Turning Ideas Into Websites
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            Building digital experiences that look good and work beautifully.
          </p>
        </div>

        {/* 2-Column Story & Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Column: Alok's Philosophy & Bio */}
          <div className="lg:col-span-7 bg-[#0D0D12] border border-white/8 rounded-[20px] p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#7C3AED]/10 to-transparent blur-3xl pointer-events-none" />
            
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#2563EB] to-[#00D4FF] p-[2px]">
                  <div className="w-full h-full bg-[#0D0D12] rounded-[14px] flex items-center justify-center">
                    <span className="font-heading font-bold text-xl text-white">AV</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{PORTFOLIO_INFO.name}</h3>
                  <p className="text-xs font-mono text-[#00D4FF]">{PORTFOLIO_INFO.role}</p>
                </div>
              </div>

              <div className="space-y-4 text-[#A1A1AA] text-sm sm:text-base leading-relaxed mb-8">
                <p>
                  I'm <span className="text-white font-medium">Alok Verma</span>, a Web Builder focused on creating modern digital experiences. I combine creative design, modern web technologies and efficient development workflows to build websites that are fast, responsive, visually impressive and easy to use.
                </p>
                <p>
                  I believe a website should be more than a passive brochure. It is an active conversion engine, the primary touchpoint of your brand, and the single highest-leverage asset for your business or creative project.
                </p>
                <p className="text-zinc-300">
                  Every project I engineer avoids cookie-cutter templates. Instead, I write clean, modular code with purposeful typography, calibrated contrast, and hardware-accelerated animations that captivate visitors and drive real business outcomes.
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Available for Q3/Q4 2026 Builds</span>
              </div>

              <button
                onClick={onContactClick}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] px-4 py-2 rounded-xl transition-all shadow-md shadow-[#7C3AED]/20 whitespace-nowrap"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Key Principles & Highlights */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="bg-[#0D0D12] border border-white/8 rounded-[20px] p-6 sm:p-8 flex-1">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Workflow className="w-4 h-4 text-[#00D4FF]" />
                <span>Core Engineering Principles</span>
              </h4>

              <div className="space-y-3.5">
                {highlights.map((h, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-left">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">{h.title}</div>
                      <div className="text-[11px] text-[#A1A1AA]">{h.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Quote / Badge Banner */}
            <div className="bg-gradient-to-r from-[#12121A] to-[#181824] border border-white/10 rounded-[20px] p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#00D4FF]/10 text-[#00D4FF] flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white">Focus On Measurable Outcomes</div>
                <div className="text-[11px] text-[#A1A1AA]">Every animation, layout decision, and line of code is tailored to increase conversions.</div>
              </div>
            </div>
          </div>

        </div>

        {/* Metrics & Proof Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-[#0D0D12] border border-white/8 hover:border-white/15 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-white group-hover:text-[#00D4FF] transition-colors mb-1 font-mono">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-zinc-300 mb-0.5">
                {stat.label}
              </div>
              <div className="text-[11px] text-[#71717A]">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
