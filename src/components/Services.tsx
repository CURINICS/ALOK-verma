import React, { useState } from 'react';
import { 
  Code, 
  Layout, 
  Building2, 
  Palette, 
  RefreshCw, 
  Zap, 
  Check, 
  ArrowRight, 
  Sparkles,
  Clock,
  DollarSign
} from 'lucide-react';
import { SERVICES, Service } from '../data/portfolioData';

interface ServicesProps {
  onSelectService: (service: Service) => void;
  onOpenEstimator: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService, onOpenEstimator }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getIcon = (iconName: Service['icon']) => {
    switch (iconName) {
      case 'code':
        return <Code className="w-5 h-5" />;
      case 'layout':
        return <Layout className="w-5 h-5" />;
      case 'building':
        return <Building2 className="w-5 h-5" />;
      case 'palette':
        return <Palette className="w-5 h-5" />;
      case 'refresh':
        return <RefreshCw className="w-5 h-5" />;
      case 'zap':
        return <Zap className="w-5 h-5" />;
      default:
        return <Code className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-24 relative bg-[#050505]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#7C3AED]/10 blur-[140px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Services & Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              What I Do
            </h2>
            <p className="text-base text-[#A1A1AA]">
              Modern websites built around your goals. Tailored solutions for startups, enterprises, and independent creators.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenEstimator}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#12121A] hover:bg-[#181824] border border-white/10 text-xs font-semibold text-white transition-all hover:border-[#7C3AED]/40 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>Interactive Cost Calculator</span>
            </button>
          </div>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-[#0D0D12] border border-white/8 hover:border-white/20 rounded-[20px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/60 group relative overflow-hidden"
            >
              {/* Top Card Decorator */}
              {service.badge && (
                <div className="absolute top-4 right-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#7C3AED]/20 text-[#00D4FF] border border-[#7C3AED]/30">
                    {service.badge}
                  </span>
                </div>
              )}

              <div>
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#12121A] border border-white/10 flex items-center justify-center text-[#00D4FF] mb-5 group-hover:bg-[#7C3AED] group-hover:text-white transition-all duration-300 shadow-sm">
                  {getIcon(service.icon)}
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#00D4FF] transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs font-medium text-[#71717A] mb-3 font-mono">
                  {service.subtitle}
                </p>
                <p className="text-xs text-[#A1A1AA] leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Benefits List */}
                <div className="space-y-2 mb-6 pt-4 border-t border-white/6">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] mb-2">
                    Key Advantages
                  </div>
                  {service.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Starting Price, Timeline, and Action Button */}
              <div className="pt-4 border-t border-white/8">
                <div className="flex items-center justify-between text-xs mb-4">
                  <div className="flex items-center gap-1 text-[#A1A1AA]">
                    <Clock className="w-3.5 h-3.5 text-[#71717A]" />
                    <span>{service.timeline}</span>
                  </div>
                  <div className="font-mono text-white font-bold">
                    Starts at <span className="text-emerald-400">{service.startingPrice}</span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectService(service)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#12121A] hover:bg-[#7C3AED] text-xs font-semibold text-white border border-white/10 hover:border-transparent transition-all duration-200 group-hover:shadow-md whitespace-nowrap"
                >
                  <span>Book This Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="bg-[#0D0D12] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="max-w-2xl">
            <h4 className="text-base font-bold text-white mb-1">
              Need a Custom Web Architecture or Retainer?
            </h4>
            <p className="text-xs text-[#A1A1AA]">
              I also build custom API integrations, high-load web dashboards, and offer dedicated monthly frontend engineering retainers.
            </p>
          </div>

          <button
            onClick={onOpenEstimator}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white font-semibold text-xs transition-all shadow-md hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            Configure Custom Project
          </button>
        </div>

      </div>
    </section>
  );
};
