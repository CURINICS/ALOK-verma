import React from 'react';
import { X, CheckCircle2, Award, Zap, Code2, ArrowRight, ShieldCheck } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenPreview: (project: Project) => void;
  onContactClick: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onOpenPreview,
  onContactClick,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0D0D12] border border-white/15 rounded-[22px] w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#12121A] border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-[#00D4FF]">
                CASE STUDY
              </span>
              <span className="text-xs text-[#71717A]">•</span>
              <span className="text-xs text-[#A1A1AA]">{project.category}</span>
            </div>
            <h3 className="text-lg font-bold text-white font-heading">{project.name}: {project.tagline}</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Executive Summary & Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="bg-[#12121A] border border-white/8 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold font-mono text-emerald-400 mb-1">{m.value}</div>
                <div className="text-xs text-[#A1A1AA]">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Section 1: The Challenge */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono uppercase tracking-wider text-[#00D4FF] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00D4FF]" />
              <span>01. The Problem & Business Challenge</span>
            </h4>
            <div className="bg-[#12121A]/80 border border-white/8 rounded-xl p-5 text-sm text-zinc-300 leading-relaxed">
              {project.caseStudy.challenge}
            </div>
          </div>

          {/* Section 2: The Solution */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono uppercase tracking-wider text-[#7C3AED] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
              <span>02. The Architecture & Solution</span>
            </h4>
            <div className="bg-[#12121A]/80 border border-white/8 rounded-xl p-5 text-sm text-zinc-300 leading-relaxed mb-3">
              {project.caseStudy.solution}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono text-[#A1A1AA]">Technical Implementation Highlights:</div>
              {project.caseStudy.architecture.map((arch, aIdx) => (
                <div key={aIdx} className="bg-[#050505] border border-white/6 rounded-lg p-3 flex items-center gap-2.5 text-xs text-zinc-200">
                  <Code2 className="w-4 h-4 text-[#7C3AED] shrink-0" />
                  <span>{arch}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Verified Results */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>03. Verified Measurable Results</span>
            </h4>
            <div className="space-y-2">
              {project.caseStudy.results.map((res, rIdx) => (
                <div key={rIdx} className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 flex items-center gap-2.5 text-xs text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-medium">{res}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="bg-[#12121A] border-t border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <button
            onClick={() => {
              onClose();
              onOpenPreview(project);
            }}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
          >
            Launch Interactive Viewport Simulator
          </button>

          <button
            onClick={() => {
              onClose();
              onContactClick();
            }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-xs font-semibold text-white transition-all shadow-md shadow-[#7C3AED]/25"
          >
            <span>Start a Project Like This</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
