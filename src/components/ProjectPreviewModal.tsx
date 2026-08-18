import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Smartphone, 
  Laptop, 
  Monitor, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Layers, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectPreviewModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenCaseStudy: (project: Project) => void;
  onContactClick: () => void;
}

export const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({
  project,
  onClose,
  onOpenCaseStudy,
  onContactClick,
}) => {
  if (!project) return null;

  const [deviceView, setDeviceView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeFeatureIndex, setActiveFeatureIndex] = useState<number>(0);
  const [cartCount, setCartCount] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'interactive' | 'specs'>('overview');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div 
        className="bg-[#0D0D12] border border-white/15 rounded-[22px] w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="bg-[#12121A] border-b border-white/10 px-5 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: project.accentColor }} 
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white font-heading">{project.name}</h3>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-[#00D4FF]">
                  {project.category}
                </span>
              </div>
              <p className="text-[11px] text-[#A1A1AA] hidden sm:block">{project.tagline}</p>
            </div>
          </div>

          {/* Device Switcher */}
          <div className="hidden md:flex items-center bg-[#050505] border border-white/10 rounded-lg p-0.5">
            <button
              onClick={() => setDeviceView('desktop')}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                deviceView === 'desktop' ? 'bg-[#7C3AED] text-white' : 'text-[#A1A1AA] hover:text-white'
              }`}
              title="Desktop View"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDeviceView('tablet')}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                deviceView === 'tablet' ? 'bg-[#7C3AED] text-white' : 'text-[#A1A1AA] hover:text-white'
              }`}
              title="Tablet View"
            >
              <Laptop className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDeviceView('mobile')}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                deviceView === 'mobile' ? 'bg-[#7C3AED] text-white' : 'text-[#A1A1AA] hover:text-white'
              }`}
              title="Mobile View"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* Simulated Interactive Viewport Container */}
          <div className="flex justify-center bg-[#050505] border border-white/8 rounded-2xl p-4 sm:p-6 overflow-hidden">
            <div 
              className={`transition-all duration-300 bg-[#0D0D12] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col ${
                deviceView === 'desktop' 
                  ? 'w-full min-h-[380px]' 
                  : deviceView === 'tablet' 
                  ? 'w-[640px] min-h-[420px]' 
                  : 'w-[340px] min-h-[460px]'
              }`}
            >
              {/* Internal simulated browser address */}
              <div className="bg-[#181824] px-3 py-2 border-b border-white/8 flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-400/80 inline-block" />
                  <span className="w-2 h-2 rounded-full bg-amber-400/80 inline-block" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400/80 inline-block" />
                  <span className="ml-2 text-white/80">{project.name.toLowerCase().replace(/\s+/g, '')}.app</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold uppercase">LIVE SIMULATION</span>
              </div>

              {/* Interactive Screen Rendering according to project previewType */}
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#0D0D12] to-[#050505]">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span 
                      className="text-xs font-mono font-bold px-2.5 py-1 rounded-full text-white"
                      style={{ backgroundColor: `${project.accentColor}33`, borderColor: project.accentColor }}
                    >
                      {project.mockupData.previewType.toUpperCase()} DEMO
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                      <Zap className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Speed: 99/100</span>
                    </div>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2 leading-tight">
                    {project.mockupData.heroTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] mb-6">
                    {project.mockupData.heroSubtitle}
                  </p>

                  {/* Simulated Metrics inside mockup */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
                    {project.mockupData.stats.map((st, sIdx) => (
                      <div key={sIdx} className="bg-[#12121A] border border-white/6 rounded-lg p-2.5 text-center">
                        <div className="text-sm sm:text-base font-bold text-white font-mono">{st.value}</div>
                        <div className="text-[10px] text-[#71717A] truncate">{st.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Interactive Controls */}
                <div className="pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => alert(`Simulated Action: Clicked "${project.mockupData.ctaText}" on ${project.name}`)}
                      className="px-4 py-2 rounded-lg text-xs font-bold text-white transition-transform active:scale-95 shadow-md"
                      style={{ backgroundColor: project.accentColor }}
                    >
                      {project.mockupData.ctaText}
                    </button>
                    
                    {project.mockupData.previewType === 'ecommerce' && (
                      <button
                        onClick={() => setCartCount(c => c + 1)}
                        className="px-3 py-2 rounded-lg text-xs font-semibold bg-white/10 text-white hover:bg-white/15"
                      >
                        Add to Cart ({cartCount})
                      </button>
                    )}
                  </div>

                  <div className="text-[11px] text-[#A1A1AA] font-mono">
                    React 19 • Hardware-Accelerated
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Project Details Grid below preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 2 Cols: Description and Features */}
            <div className="md:col-span-2 space-y-4">
              <div>
                <h4 className="text-sm font-bold text-white mb-2">Project Overview</h4>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {project.longDescription}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#71717A] mb-2">
                  Key Technical Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feat, fIdx) => (
                    <div key={fIdx} className="bg-[#12121A] border border-white/6 rounded-lg p-2.5 flex items-center gap-2 text-xs text-zinc-300">
                      <Sparkles className="w-3.5 h-3.5 text-[#00D4FF] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#71717A] mb-2">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#181824] text-white border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 1 Col: Verified Results & Action Buttons */}
            <div className="bg-[#12121A] border border-white/10 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-3">
                  <TrendingUp className="w-4 h-4" />
                  <span>Verified Impact</span>
                </div>

                <div className="space-y-3 mb-6">
                  {project.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="bg-[#0D0D12] border border-white/6 rounded-lg p-2.5 flex items-center justify-between">
                      <span className="text-xs text-[#A1A1AA]">{m.label}</span>
                      <span className="text-sm font-bold text-emerald-400 font-mono">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-white/8">
                <button
                  onClick={() => onOpenCaseStudy(project)}
                  className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
                >
                  Read Full Case Study
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onContactClick();
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-xs font-semibold text-white transition-all shadow-md shadow-[#7C3AED]/20"
                >
                  Build a Similar Site
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
