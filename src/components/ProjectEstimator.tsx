import React, { useState } from 'react';
import { 
  Sparkles, 
  Calculator, 
  Check, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  Zap,
  HelpCircle,
  RotateCcw
} from 'lucide-react';

interface ProjectEstimatorProps {
  onApplyEstimateToContact: (estimateData: {
    projectType: string;
    pages: number;
    timeline: string;
    estimatedCost: number;
    estimatedDays: number;
    selectedAddons: string[];
  }) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onApplyEstimateToContact }) => {
  const [projectType, setProjectType] = useState<'landing' | 'business' | 'saas' | 'redesign' | 'ecommerce'>('landing');
  const [pages, setPages] = useState<number>(3);
  const [timelineSpeed, setTimelineSpeed] = useState<'standard' | 'rush'>('standard');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'seo',
    'motion'
  ]);

  const basePrices = {
    landing: { base: 890, pageCost: 120, baseDays: 7 },
    business: { base: 1490, pageCost: 150, baseDays: 14 },
    saas: { base: 1990, pageCost: 180, baseDays: 18 },
    redesign: { base: 1290, pageCost: 130, baseDays: 12 },
    ecommerce: { base: 2200, pageCost: 200, baseDays: 21 },
  };

  const projectLabels = {
    landing: 'High-Converting Landing Page',
    business: 'Multi-Page Business Website',
    saas: 'SaaS Platform & Web App Interface',
    redesign: 'Website Redesign & Modernization',
    ecommerce: 'E-Commerce Storefront',
  };

  const addonsList = [
    { id: 'seo', name: 'Advanced Schema & SEO Architecture', cost: 250, days: 2 },
    { id: 'motion', name: 'Cinematic Micro-Interactions & 60fps Physics', cost: 350, days: 3 },
    { id: 'cms', name: 'Headless CMS Integration (Sanity / Strapi)', cost: 450, days: 4 },
    { id: 'audit', name: '100/100 Core Web Vitals Optimization Guarantee', cost: 300, days: 2 },
    { id: 'analytics', name: 'Custom Conversion Funnel & Pixel Tracking', cost: 180, days: 1 },
    { id: 'auth', name: 'User Authentication & Gated Portal', cost: 500, days: 5 },
  ];

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Calculate pricing
  const currentBase = basePrices[projectType];
  const pagesCost = Math.max(0, pages - 1) * currentBase.pageCost;
  const addonsCost = selectedAddons.reduce((acc, id) => {
    const found = addonsList.find(a => a.id === id);
    return acc + (found ? found.cost : 0);
  }, 0);

  const subtotal = currentBase.base + pagesCost + addonsCost;
  const finalPrice = timelineSpeed === 'rush' ? Math.round(subtotal * 1.25) : subtotal;

  const totalDays = currentBase.baseDays + Math.round(pages * 0.8) + selectedAddons.reduce((acc, id) => {
    const found = addonsList.find(a => a.id === id);
    return acc + (found ? found.days : 0);
  }, 0);

  const finalDays = timelineSpeed === 'rush' ? Math.max(4, Math.round(totalDays * 0.6)) : totalDays;

  const handleApply = () => {
    onApplyEstimateToContact({
      projectType: projectLabels[projectType],
      pages,
      timeline: timelineSpeed === 'rush' ? `Rush Delivery (~${finalDays} days)` : `Standard (~${finalDays} days)`,
      estimatedCost: finalPrice,
      estimatedDays: finalDays,
      selectedAddons: selectedAddons.map(id => addonsList.find(a => a.id === id)?.name || id)
    });
  };

  return (
    <section id="estimator" className="py-24 relative bg-[#050505] border-t border-white/5">
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-r from-[#7C3AED]/10 via-[#00D4FF]/10 to-[#2563EB]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Project Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Calculate Your Investment
          </h2>
          <p className="text-base text-[#A1A1AA]">
            Get an instant, transparent estimate for your next digital build. Adjust features, timeline, and scope with real-time calculations.
          </p>
        </div>

        {/* 2-Column Interactive Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Scope & Feature Controls (7 Cols) */}
          <div className="lg:col-span-7 bg-[#0D0D12] border border-white/8 rounded-[22px] p-6 sm:p-8 space-y-8">
            
            {/* Step 1: Project Type */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#00D4FF] mb-3">
                01. Select Project Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(['landing', 'business', 'saas', 'redesign', 'ecommerce'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setProjectType(type)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      projectType === type
                        ? 'bg-[#7C3AED]/20 border-[#7C3AED] text-white shadow-sm'
                        : 'bg-[#12121A] border-white/6 text-[#A1A1AA] hover:text-white hover:bg-[#181824]'
                    }`}
                  >
                    <div className="text-xs font-bold">{projectLabels[type]}</div>
                    <div className="text-[10px] text-[#71717A] mt-0.5">
                      Base starts at ${basePrices[type].base}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Number of Pages */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-mono uppercase tracking-wider text-[#00D4FF]">
                  02. Estimated Page Count
                </label>
                <span className="text-sm font-bold font-mono text-white bg-[#12121A] px-3 py-1 rounded-lg border border-white/8">
                  {pages} {pages === 1 ? 'Page' : 'Pages'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="w-full h-2 bg-[#27272A] rounded-lg appearance-none cursor-pointer accent-[#7C3AED]"
              />
              <div className="flex justify-between text-[10px] text-[#71717A] mt-1.5 font-mono">
                <span>1 (Focused Landing)</span>
                <span>5 (Standard Site)</span>
                <span>10+ (Extensive Portal)</span>
              </div>
            </div>

            {/* Step 3: Add-ons & Superpowers */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#00D4FF] mb-3">
                03. Select Capabilities & Add-Ons
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {addonsList.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl border text-left flex items-start justify-between gap-2 transition-all ${
                        isChecked
                          ? 'bg-[#12121A] border-[#00D4FF]/60 text-white'
                          : 'bg-[#12121A]/50 border-white/6 text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-medium">{addon.name}</div>
                        <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                          +${addon.cost} • +{addon.days}d
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 mt-0.5 ${
                        isChecked ? 'bg-[#00D4FF] border-[#00D4FF] text-black' : 'border-white/20'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Timeline Priority */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#00D4FF] mb-3">
                04. Delivery Velocity
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTimelineSpeed('standard')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    timelineSpeed === 'standard'
                      ? 'bg-[#7C3AED]/20 border-[#7C3AED] text-white'
                      : 'bg-[#12121A] border-white/6 text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold">Standard Pace</div>
                  <div className="text-[10px] text-[#71717A]">Normal queue & rigorous review</div>
                </button>

                <button
                  onClick={() => setTimelineSpeed('rush')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    timelineSpeed === 'rush'
                      ? 'bg-[#7C3AED]/20 border-[#7C3AED] text-white'
                      : 'bg-[#12121A] border-white/6 text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold text-amber-300">Rush Priority (+25%)</div>
                  <div className="text-[10px] text-[#71717A]">Dedicated sprint (~40% faster)</div>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Live Estimate Summary Card (5 Cols Sticky) */}
          <div className="lg:col-span-5 bg-[#0D0D12] border border-white/12 rounded-[22px] p-6 sm:p-8 sticky top-28 shadow-2xl relative overflow-hidden">
            
            {/* Top Badge */}
            <div className="flex items-center justify-between pb-4 border-b border-white/8 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                  Instant Quote Summary
                </span>
              </div>
              <span className="text-[11px] text-[#71717A] font-mono">EST-2026</span>
            </div>

            {/* Price Display */}
            <div className="mb-6 bg-[#050505] border border-white/8 rounded-2xl p-5 text-center">
              <div className="text-xs text-[#A1A1AA] font-mono uppercase tracking-wider mb-1">
                Estimated Project Investment
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold font-heading text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-emerald-400 font-mono mb-2">
                ${finalPrice.toLocaleString()}
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-[#00D4FF] bg-[#12121A] px-3 py-1 rounded-full font-mono border border-white/6">
                <Clock className="w-3.5 h-3.5" />
                <span>Estimated Turnaround: ~{finalDays} business days</span>
              </div>
            </div>

            {/* Line Items Breakdown */}
            <div className="space-y-2.5 text-xs mb-6 text-[#A1A1AA]">
              <div className="flex justify-between py-1 border-b border-white/4">
                <span>Base ({projectLabels[projectType]})</span>
                <span className="text-white font-mono">${currentBase.base}</span>
              </div>
              {pages > 1 && (
                <div className="flex justify-between py-1 border-b border-white/4">
                  <span>Additional Pages ({pages - 1})</span>
                  <span className="text-white font-mono">+${pagesCost}</span>
                </div>
              )}
              {selectedAddons.length > 0 && (
                <div className="flex justify-between py-1 border-b border-white/4">
                  <span>Add-ons ({selectedAddons.length})</span>
                  <span className="text-white font-mono">+${addonsCost}</span>
                </div>
              )}
              {timelineSpeed === 'rush' && (
                <div className="flex justify-between py-1 border-b border-white/4 text-amber-300">
                  <span>Priority Rush Sprint</span>
                  <span className="font-mono">+${finalPrice - subtotal}</span>
                </div>
              )}
            </div>

            {/* Included Guarantees */}
            <div className="space-y-1.5 mb-6 text-[11px] text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>30 Days Free Post-Launch Bug Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>95+ Google Lighthouse Speed Commitment</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>100% Full Source Code & Asset Ownership</span>
              </div>
            </div>

            {/* Transfer to Proposal Button */}
            <button
              onClick={handleApply}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] hover:from-[#6D28D9] hover:to-[#1D4ED8] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#7C3AED]/25 transition-transform hover:scale-[1.01] active:scale-[0.98] whitespace-nowrap"
            >
              <span>Lock In Estimate & Send Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[10px] text-center text-[#71717A] mt-3">
              No immediate commitment required. Alok will verify scope on our intro call.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};
