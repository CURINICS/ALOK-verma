import React from 'react';
import { Sparkles, CheckCircle2, ArrowRight, Clock, Layers, ShieldCheck } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/portfolioData';

interface ProcessProps {
  onStartProject: () => void;
}

export const Process: React.FC<ProcessProps> = ({ onStartProject }) => {
  return (
    <section id="process" className="py-24 relative bg-[#050505] border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#2563EB]/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Structured Execution</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            How We Build Together
          </h2>
          <p className="text-base text-[#A1A1AA]">
            A transparent 5-step engineering and design workflow with zero guesswork, crystal-clear milestones, and guaranteed delivery.
          </p>
        </div>

        {/* 5-Step Process Timeline Grid */}
        <div className="space-y-6 max-w-5xl mx-auto mb-16">
          {WORKFLOW_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#0D0D12] border border-white/8 hover:border-white/20 rounded-[22px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 hover:shadow-xl hover:shadow-black/50 group"
            >
              {/* Step indicator and Details */}
              <div className="flex items-start gap-5 flex-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#7C3AED]/20 via-[#2563EB]/20 to-[#00D4FF]/20 border border-white/10 flex items-center justify-center font-mono font-extrabold text-lg sm:text-xl text-white shrink-0 group-hover:border-[#7C3AED]/60 group-hover:scale-105 transition-all">
                  {step.step}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                      {step.name}
                    </h3>
                    <span className="text-xs font-mono text-[#71717A] bg-white/5 px-2.5 py-0.5 rounded-full">
                      {step.tagline}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-2xl">
                    {step.description}
                  </p>

                  {/* Deliverables List */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {step.deliverables.map((del, dIdx) => (
                      <span
                        key={dIdx}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-[#12121A] text-zinc-300 px-2.5 py-1 rounded-lg border border-white/6"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{del}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline pill */}
              <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 border-white/6 pt-3 md:pt-0">
                <div className="text-[11px] font-mono text-[#71717A] uppercase tracking-wider hidden md:block">
                  Duration
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white bg-[#12121A] px-3 py-1.5 rounded-xl border border-white/10">
                  <Clock className="w-3.5 h-3.5 text-[#00D4FF]" />
                  <span>{step.timeline}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Process Guarantee Banner */}
        <div className="bg-gradient-to-r from-[#0D0D12] via-[#12121A] to-[#0D0D12] border border-white/10 rounded-[22px] p-8 text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="text-lg font-bold text-white mb-1">
              Ready to Kick Off Step 01?
            </h4>
            <p className="text-xs text-[#A1A1AA]">
              Receive a detailed roadmap and technical proposal within 24 hours of our initial talk.
            </p>
          </div>

          <button
            onClick={onStartProject}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white text-xs font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#7C3AED]/25 whitespace-nowrap"
          >
            Start Discovery Now
          </button>
        </div>

      </div>
    </section>
  );
};
