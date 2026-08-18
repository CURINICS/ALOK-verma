import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Code2, 
  Layers, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  Play, 
  Terminal, 
  ExternalLink,
  Laptop,
  Smartphone,
  Gauge
} from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreWork: () => void;
  onStartProject: () => void;
  onOpenEstimator: () => void;
  onOpenAudit: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreWork,
  onStartProject,
  onOpenEstimator,
  onOpenAudit
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'vitals'>('preview');
  const [interactiveMode, setInteractiveMode] = useState<'desktop' | 'mobile'>('desktop');
  const [liveTheme, setLiveTheme] = useState<'purple' | 'cyan' | 'blue'>('purple');
  const [demoMetric, setDemoMetric] = useState(44);

  const themeColors = {
    purple: { bg: '#7C3AED', text: 'text-purple-400', border: 'border-purple-500/40', glow: 'rgba(124, 58, 237, 0.25)' },
    cyan: { bg: '#00D4FF', text: 'text-cyan-400', border: 'border-cyan-500/40', glow: 'rgba(0, 212, 255, 0.25)' },
    blue: { bg: '#2563EB', text: 'text-blue-400', border: 'border-blue-500/40', glow: 'rgba(37, 99, 235, 0.25)' },
  };

  return (
    <section id="hero" className="relative pt-28 sm:pt-36 pb-20 overflow-hidden bg-grid-pattern">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-[#7C3AED]/15 via-[#2563EB]/10 to-[#00D4FF]/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-[#00D4FF]/8 blur-[100px] rounded-full pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Eyebrow Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12121A] border border-white/10 shadow-sm backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[11px] font-mono font-semibold tracking-wider text-[#A1A1AA] uppercase">
              WEB BUILDER & ARCHITECT
            </span>
            <span className="text-white/20">•</span>
            <span className="text-[11px] font-medium text-emerald-400">
              Accepting New Projects
            </span>
          </div>
        </div>

        {/* Hero Headline & Subheadline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-6">
            I Build Websites That Turn Ideas Into{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#00D4FF] to-[#7C3AED]">
              Digital Experiences.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-[#A1A1AA] max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            I'm <span className="text-white font-medium">Alok Verma</span>, a Web Builder creating modern, responsive, and high-performance websites for businesses, creators, and startups.
          </p>

          {/* CTAs Row */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <button
              onClick={onExploreWork}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] hover:from-[#6D28D9] hover:to-[#1D4ED8] text-white font-semibold text-sm transition-all shadow-lg shadow-[#7C3AED]/25 hover:shadow-[#7C3AED]/40 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#12121A] hover:bg-[#181824] border border-white/12 text-white font-semibold text-sm transition-all hover:border-[#00D4FF]/40 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <span>Start a Project</span>
            </button>

            <button
              onClick={onOpenAudit}
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#0D0D12]/80 hover:bg-[#15151F] border border-white/8 text-[#A1A1AA] hover:text-[#00D4FF] font-medium text-xs transition-all whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
              <span>Free Site Audit Tool</span>
            </button>
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12 text-left">
          <div className="bg-[#0D0D12]/70 border border-white/8 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#7C3AED]/15 flex items-center justify-center text-[#7C3AED] shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-white font-mono">0.4s Speed</div>
              <div className="text-[11px] text-[#A1A1AA]">Sub-second loading</div>
            </div>
          </div>

          <div className="bg-[#0D0D12]/70 border border-white/8 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB]/15 flex items-center justify-center text-[#2563EB] shrink-0">
              <Gauge className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-white font-mono">100/100</div>
              <div className="text-[11px] text-[#A1A1AA]">Google Lighthouse</div>
            </div>
          </div>

          <div className="bg-[#0D0D12]/70 border border-white/8 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/15 flex items-center justify-center text-[#00D4FF] shrink-0">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-white font-mono">React & TS</div>
              <div className="text-[11px] text-[#A1A1AA]">Clean architecture</div>
            </div>
          </div>

          <div className="bg-[#0D0D12]/70 border border-white/8 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-white font-mono">60+ Sites</div>
              <div className="text-[11px] text-[#A1A1AA]">Proven track record</div>
            </div>
          </div>
        </div>

        {/* Interactive Futuristic Web Experience Showcase Card */}
        <div className="relative max-w-5xl mx-auto">
          {/* Subtle Outer Frame Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#7C3AED]/30 via-[#2563EB]/20 to-[#00D4FF]/30 rounded-[22px] blur-lg opacity-70" />
          
          <div className="relative bg-[#0D0D12] border border-white/15 rounded-[20px] shadow-2xl overflow-hidden">
            
            {/* Top Browser Chrome */}
            <div className="bg-[#12121A] border-b border-white/10 px-4 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 shrink-0">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>

              {/* URL Address Bar */}
              <div className="flex-1 max-w-md bg-[#050505] border border-white/10 rounded-lg px-3 py-1 flex items-center justify-between text-xs text-[#A1A1AA] font-mono">
                <span className="flex items-center gap-1.5 truncate">
                  <span className="text-emerald-400">https://</span>
                  <span className="text-white">alokverma.dev</span>
                  <span className="text-[#71717A]">/live-interactive-preview</span>
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-semibold uppercase">
                  ACTIVE 60FPS
                </span>
              </div>

              {/* Viewport & View Mode Controls */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="bg-[#050505] border border-white/10 rounded-lg p-0.5 flex items-center">
                  <button
                    onClick={() => setActiveTab('preview')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      activeTab === 'preview' ? 'bg-[#7C3AED] text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    UI Live
                  </button>
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      activeTab === 'code' ? 'bg-[#7C3AED] text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    Source Code
                  </button>
                  <button
                    onClick={() => setActiveTab('vitals')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      activeTab === 'vitals' ? 'bg-[#7C3AED] text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    Lighthouse
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Browser Canvas Body */}
            <div className="p-4 sm:p-8 min-h-[420px] flex flex-col justify-between bg-gradient-to-b from-[#0D0D12] to-[#050505]">
              
              {activeTab === 'preview' && (
                <div className="space-y-6">
                  {/* Floating Mini Interactive Header inside mockup */}
                  <div className="flex items-center justify-between border-b border-white/8 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] flex items-center justify-center font-mono text-xs font-bold text-black">
                        ⚡
                      </div>
                      <span className="font-heading text-sm font-semibold text-white">
                        NextGen Digital Experience Simulator
                      </span>
                    </div>

                    {/* Interactive Customizer Inside Mockup */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#A1A1AA] hidden sm:inline">Theme Accent:</span>
                      <div className="flex items-center gap-1.5">
                        {(['purple', 'cyan', 'blue'] as const).map((t) => (
                          <button
                            key={t}
                            onClick={() => setLiveTheme(t)}
                            className={`w-5 h-5 rounded-full border-2 transition-all ${
                              liveTheme === t ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                            style={{ backgroundColor: themeColors[t].bg }}
                            title={`Switch accent to ${t}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Mockup Content */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    {/* Main Featured Interactive Card */}
                    <div className="md:col-span-2 bg-[#12121A]/90 border border-white/10 rounded-xl p-5 relative overflow-hidden">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded bg-white/5 ${themeColors[liveTheme].text}`}>
                          LIVE INTERACTION DEMO
                        </span>
                        <span className="text-xs text-[#A1A1AA]">Real-time React State</span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2">
                        Turn Visitor Traffic Into Measurable Revenue
                      </h3>
                      <p className="text-xs text-[#A1A1AA] mb-4">
                        Modern websites engineered with sub-second speeds, tailored visual aesthetics, and single-line controls that guide visitors directly to conversions.
                      </p>

                      {/* Interactive Slider & Live Calculator Widget */}
                      <div className="bg-[#050505] border border-white/8 rounded-lg p-3.5 mb-4">
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="text-[#A1A1AA]">Simulate Conversion Lift:</span>
                          <span className="font-mono font-bold text-emerald-400">+{demoMetric}% increase</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="85"
                          value={demoMetric}
                          onChange={(e) => setDemoMetric(Number(e.target.value))}
                          className="w-full h-1.5 bg-[#27272A] rounded-lg appearance-none cursor-pointer accent-[#7C3AED]"
                        />
                        <div className="flex justify-between text-[10px] text-[#71717A] mt-1 font-mono">
                          <span>Standard Baseline</span>
                          <span>Alok Verma Optimized</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setDemoMetric(prev => Math.min(85, prev + 5))}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
                        >
                          Test Micro-Interaction
                        </button>
                        <span className="text-xs text-[#A1A1AA]">
                          Estimated monthly impact: <span className="text-white font-bold font-mono">${(demoMetric * 140).toLocaleString()}</span>
                        </span>
                      </div>
                    </div>

                    {/* Side Metric Panel Inside Mockup */}
                    <div className="bg-[#12121A]/90 border border-white/10 rounded-xl p-5 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-mono text-[#A1A1AA] uppercase tracking-wider mb-2">
                          Telemetry & Speed
                        </div>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-[#A1A1AA]">First Contentful Paint</span>
                              <span className="text-emerald-400 font-mono font-bold">0.32s</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div className="w-[96%] h-full bg-emerald-400 rounded-full" />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-[#A1A1AA]">Cumulative Layout Shift</span>
                              <span className="text-emerald-400 font-mono font-bold">0.000</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div className="w-[100%] h-full bg-emerald-400 rounded-full" />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-[#A1A1AA]">Accessibility WCAG</span>
                              <span className="text-emerald-400 font-mono font-bold">100/100</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div className="w-[100%] h-full bg-emerald-400 rounded-full" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/8 text-[11px] text-[#A1A1AA] flex items-center justify-between">
                        <span>Architecture:</span>
                        <span className="text-white font-mono font-medium">React + Tailwind v4</span>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {activeTab === 'code' && (
                <div className="bg-[#050505] border border-white/10 rounded-xl p-4 font-mono text-xs text-[#A1A1AA] overflow-x-auto">
                  <div className="flex items-center justify-between text-[#71717A] border-b border-white/8 pb-2 mb-3">
                    <span>src/components/DigitalExperience.tsx</span>
                    <span className="text-emerald-400">TypeScript 5.8 • Strict</span>
                  </div>
                  <pre className="text-left leading-relaxed">
                    <span className="text-purple-400">import</span> React, &#123; useState, useEffect &#125; <span className="text-purple-400">from</span> <span className="text-emerald-300">'react'</span>;<br/>
                    <span className="text-purple-400">import</span> &#123; createEngine &#125; <span className="text-purple-400">from</span> <span className="text-emerald-300">'@alokverma/web-core'</span>;<br/><br/>
                    <span className="text-blue-400">export function</span> <span className="text-yellow-300">ModernWebExperience</span>(&#123; clientVision &#125;) &#123;<br/>
                    &nbsp;&nbsp;<span className="text-blue-400">const</span> [performance] = useState(&#123; lighthouse: <span className="text-cyan-300">100</span>, fcp: <span className="text-emerald-300">'0.35s'</span> &#125;);<br/>
                    &nbsp;&nbsp;<span className="text-blue-400">const</span> [conversion] = useState(&#123; status: <span className="text-emerald-300">'Optimized'</span>, lift: <span className="text-emerald-300">'+44%'</span> &#125;);<br/><br/>
                    &nbsp;&nbsp;<span className="text-purple-400">return</span> (<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-300">section</span> className=<span className="text-emerald-300">"grid-experience sub-second-load"</span>&gt;<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-yellow-300">HeroExperience</span> aesthetic=<span className="text-emerald-300">"cinematic-dark"</span> /&gt;<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-yellow-300">ConversionPipeline</span> targetScore=&#123;<span className="text-cyan-300">100</span>&#125; /&gt;<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-blue-300">section</span>&gt;<br/>
                    &nbsp;&nbsp;);<br/>
                    &#125;
                  </pre>
                </div>
              )}

              {activeTab === 'vitals' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
                  <div className="bg-[#12121A] border border-white/10 rounded-xl p-4 text-center">
                    <div className="w-16 h-16 rounded-full border-4 border-emerald-400 flex items-center justify-center mx-auto mb-2 text-xl font-bold font-mono text-emerald-400">
                      100
                    </div>
                    <div className="text-xs font-semibold text-white">Performance</div>
                    <div className="text-[10px] text-[#A1A1AA]">0.3s FCP / 0.7s LCP</div>
                  </div>

                  <div className="bg-[#12121A] border border-white/10 rounded-xl p-4 text-center">
                    <div className="w-16 h-16 rounded-full border-4 border-emerald-400 flex items-center justify-center mx-auto mb-2 text-xl font-bold font-mono text-emerald-400">
                      100
                    </div>
                    <div className="text-xs font-semibold text-white">Accessibility</div>
                    <div className="text-[10px] text-[#A1A1AA]">WCAG 2.1 AA Compliant</div>
                  </div>

                  <div className="bg-[#12121A] border border-white/10 rounded-xl p-4 text-center">
                    <div className="w-16 h-16 rounded-full border-4 border-emerald-400 flex items-center justify-center mx-auto mb-2 text-xl font-bold font-mono text-emerald-400">
                      100
                    </div>
                    <div className="text-xs font-semibold text-white">Best Practices</div>
                    <div className="text-[10px] text-[#A1A1AA]">Modern Security & HTTPS</div>
                  </div>

                  <div className="bg-[#12121A] border border-white/10 rounded-xl p-4 text-center">
                    <div className="w-16 h-16 rounded-full border-4 border-emerald-400 flex items-center justify-center mx-auto mb-2 text-xl font-bold font-mono text-emerald-400">
                      100
                    </div>
                    <div className="text-xs font-semibold text-white">SEO Structure</div>
                    <div className="text-[10px] text-[#A1A1AA]">JSON-LD & OpenGraph</div>
                  </div>
                </div>
              )}

              {/* Bottom Interactive Bar inside mockup */}
              <div className="pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-[#A1A1AA]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  <span>Available for custom projects • Built with React 19 & Vite</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={onOpenEstimator}
                    className="text-xs font-semibold text-[#00D4FF] hover:underline flex items-center gap-1"
                  >
                    <span>Calculate my project cost</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
