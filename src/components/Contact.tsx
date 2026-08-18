import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Loader2, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  ChevronDown, 
  MessageSquare, 
  DollarSign, 
  Clock,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_INFO, FAQS } from '../data/portfolioData';

interface ContactProps {
  prefillData?: {
    projectType?: string;
    budget?: string;
    timeline?: string;
    message?: string;
    estimatedScope?: any;
  } | null;
}

export const Contact: React.FC<ContactProps> = ({ prefillData }) => {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [projectType, setProjectType] = useState('Website Development');
  const [budget, setBudget] = useState('$1,500 - $3,000');
  const [timeline, setTimeline] = useState('Standard (2-3 weeks)');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (prefillData) {
      if (prefillData.projectType) setProjectType(prefillData.projectType);
      if (prefillData.budget) setBudget(prefillData.budget);
      if (prefillData.timeline) setTimeline(prefillData.timeline);
      if (prefillData.message) setMessage(prefillData.message);
    }
  }, [prefillData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contactInfo || !message) {
      setError('Please fill in your name, contact information, and project details.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: contactInfo,
          projectType,
          budget,
          timeline,
          message,
          estimatedScope: prefillData?.estimatedScope || null
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit proposal.');

      setSubmitted(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (_) {}

    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please connect directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const getWhatsAppDynamicUrl = () => {
    const text = encodeURIComponent(
      `Hi Alok,\nName: ${name || 'Prospective Client'}\nProject: ${projectType}\nBudget: ${budget}\nDetails: ${message || 'I would like to discuss building a website.'}`
    );
    return `https://wa.me/919198860914?text=${text}`;
  };

  return (
    <section id="contact" className="py-24 relative bg-[#050505] border-t border-white/5">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-[#25D366]/10 via-[#7C3AED]/8 to-transparent blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#25D366] uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Contact & Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Let's Build Something Exceptional
          </h2>
          <p className="text-base text-[#A1A1AA]">
            Have an upcoming project, redesign, or idea? Reach out directly on WhatsApp for immediate response and project discussion.
          </p>
        </div>

        {/* 2-Column Contact & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-24 max-w-6xl mx-auto">
          
          {/* Left Column: Direct info & Availability (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card with Direct WhatsApp Focus */}
            <div className="bg-[#0D0D12] border border-white/8 rounded-[22px] p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Direct Contact</h3>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  I work directly with founders, CTOs, businesses, and creators worldwide. Connect with me directly on WhatsApp for instant communication.
                </p>
              </div>

              {/* Direct WhatsApp Callout Card */}
              <a
                href={PORTFOLIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3 p-4 rounded-2xl bg-gradient-to-br from-[#12121A] to-[#16291C] border border-[#25D366]/30 hover:border-[#25D366] transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] group-hover:scale-105 transition-transform">
                      {/* WhatsApp SVG Icon */}
                      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.79 14.07c-.24.68-1.4 1.25-1.95 1.33-.51.08-1.17.11-3.37-.8-2.82-1.17-4.63-4.04-4.77-4.23-.14-.19-1.14-1.52-1.14-2.9 0-1.38.72-2.06.98-2.35.25-.28.56-.35.75-.35.19 0 .38 0 .54.01.18.01.41-.07.64.49.24.57.81 1.99.88 2.14.07.15.12.33.02.53-.1.19-.15.31-.3.48-.15.18-.31.39-.45.53-.15.15-.3.32-.13.62.17.3 7.6 1.24 1.63 2.02.87.77 1.6 1.01 1.83 1.13.23.11.36.1.5-.06.13-.15.58-.68.74-.91.15-.24.31-.19.52-.12.22.08 1.38.65 1.62.77.24.12.4.18.46.28.06.1.06.58-.18 1.26z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-[#25D366] uppercase tracking-wider font-semibold">
                        WhatsApp Direct
                      </div>
                      <div className="text-sm font-bold text-white font-mono group-hover:text-[#25D366] transition-colors">
                        {PORTFOLIO_INFO.whatsappFormatted}
                      </div>
                    </div>
                  </div>

                  <span className="p-2 rounded-xl bg-white/5 group-hover:bg-[#25D366] group-hover:text-black text-zinc-300 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="text-xs text-[#A1A1AA] pt-1">
                  Click to open WhatsApp directly and start a conversation.
                </div>
              </a>

              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3.5 text-xs text-zinc-300 p-3 rounded-xl bg-[#12121A] border border-white/6">
                  <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/15 flex items-center justify-center text-[#00D4FF] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-[#71717A] font-mono uppercase">Location</div>
                    <div className="font-semibold text-white">{PORTFOLIO_INFO.location}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-xs text-zinc-300 p-3 rounded-xl bg-[#12121A] border border-white/6">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-[#71717A] font-mono uppercase">Current Availability</div>
                    <div className="font-semibold text-emerald-400">{PORTFOLIO_INFO.availability}</div>
                  </div>
                </div>
              </div>

              {/* Guarantees Box */}
              <div className="pt-4 border-t border-white/8 space-y-2 text-xs text-[#A1A1AA]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Instant response on WhatsApp</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>24-hour turnaround on complete technical roadmaps</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Proposal Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#0D0D12] border border-white/8 rounded-[22px] p-6 sm:p-8 relative">
            
            {prefillData?.estimatedScope && (
              <div className="mb-6 bg-gradient-to-r from-[#7C3AED]/20 to-[#00D4FF]/20 border border-[#7C3AED]/30 rounded-xl p-3.5 flex items-center justify-between text-xs">
                <span className="text-[#00D4FF] font-medium flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Estimate loaded: ${prefillData.estimatedScope.estimatedCost?.toLocaleString()} ({prefillData.estimatedScope.pages} pages)
                </span>
                <span className="text-[10px] font-mono text-[#A1A1AA]">Auto-populated</span>
              </div>
            )}

            {submitted ? (
              <div className="py-12 text-center space-y-5 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Inquiry Received!</h3>
                <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-white font-semibold">{name}</span>. Your details have been submitted. For immediate consultation, continue to WhatsApp:
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={getWhatsAppDynamicUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold text-xs uppercase tracking-wider transition-transform hover:scale-[1.02] shadow-lg shadow-[#25D366]/20"
                  >
                    <span>Continue on WhatsApp</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name and Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Your Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#71717A] focus:outline-none focus:border-[#25D366] transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      WhatsApp / Phone Number <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. +91 98765 43210"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#71717A] focus:outline-none focus:border-[#25D366] transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Project Type and Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Project Type
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#25D366] transition-colors"
                    >
                      <option>High-Converting Landing Page</option>
                      <option>Full Website Development</option>
                      <option>Business / Corporate Website</option>
                      <option>SaaS / Web App UI Interface</option>
                      <option>Website Redesign & Modernization</option>
                      <option>Speed & SEO Optimization Audit</option>
                      <option>Other Custom Architecture</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Approximate Budget
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#25D366] transition-colors"
                    >
                      <option>$890 - $1,500</option>
                      <option>$1,500 - $3,000</option>
                      <option>$3,000 - $5,000</option>
                      <option>$5,000+</option>
                      <option>Flexible / Undecided</option>
                    </select>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Desired Timeline
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#25D366] transition-colors"
                  >
                    <option>Standard (2-3 weeks)</option>
                    <option>Rush Sprint (7-10 days)</option>
                    <option>1 Month+</option>
                    <option>Flexible start</option>
                  </select>
                </div>

                {/* Message / Scope */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Project Details & Goals <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your website requirements, target audience, and features..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#71717A] focus:outline-none focus:border-[#25D366] transition-colors resize-none"
                    required
                  />
                </div>

                {error && (
                  <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {/* Primary WhatsApp Direct Button */}
                  <a
                    href={getWhatsAppDynamicUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20 transition-transform hover:scale-[1.01] active:scale-[0.98] whitespace-nowrap"
                  >
                    {/* WhatsApp Icon */}
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.79 14.07c-.24.68-1.4 1.25-1.95 1.33-.51.08-1.17.11-3.37-.8-2.82-1.17-4.63-4.04-4.77-4.23-.14-.19-1.14-1.52-1.14-2.9 0-1.38.72-2.06.98-2.35.25-.28.56-.35.75-.35.19 0 .38 0 .54.01.18.01.41-.07.64.49.24.57.81 1.99.88 2.14.07.15.12.33.02.53-.1.19-.15.31-.3.48-.15.18-.31.39-.45.53-.15.15-.3.32-.13.62.17.3 7.6 1.24 1.63 2.02.87.77 1.6 1.01 1.83 1.13.23.11.36.1.5-.06.13-.15.58-.68.74-.91.15-.24.31-.19.52-.12.22.08 1.38.65 1.62.77.24.12.4.18.46.28.06.1.06.58-.18 1.26z" />
                    </svg>
                    <span>Direct WhatsApp Chat</span>
                  </a>

                  {/* Submit Proposal Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] hover:from-[#6D28D9] hover:to-[#1D4ED8] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#7C3AED]/25 transition-transform hover:scale-[1.01] active:scale-[0.98] whitespace-nowrap"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Inquiry Form</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[10px] text-center text-[#71717A] pt-1">
                  Direct WhatsApp: <span className="text-white font-mono">{PORTFOLIO_INFO.whatsappFormatted}</span>. Instant response guaranteed.
                </p>

              </form>
            )}

          </div>

        </div>

        {/* FAQ Accordion Section */}
        <div className="max-w-4xl mx-auto pt-8 border-t border-white/8">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-white mb-2">Frequently Asked Questions</h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA]">Everything you need to know about working with Alok.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#0D0D12] border border-white/8 rounded-xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-white hover:text-[#00D4FF] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-[#71717A] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#00D4FF]' : ''
                    }`} />
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-0 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed border-t border-white/4 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
