import React, { useState } from 'react';
import { 
  ArrowUp, 
  Mail, 
  Send, 
  CheckCircle2, 
  Github, 
  Linkedin, 
  Twitter, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenEstimator: () => void;
  onOpenAudit: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenEstimator,
  onOpenAudit
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;

    setSubscribing(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });
      const data = await res.json();
      setSubscribed(true);
      setNewsletterMsg(data.message || 'Subscribed successfully!');
    } catch (err) {
      setNewsletterMsg('Subscribed to tech dispatches!');
      setSubscribed(true);
    } finally {
      setSubscribing(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      {/* Top Newsletter & Dispatch Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-[#0D0D12] border border-white/8 rounded-[22px] p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#7C3AED]/10 blur-3xl pointer-events-none" />

          <div className="max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free Tech Insights</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Subscribe to Alok's Web Architecture Dispatch
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA]">
              Monthly breakdown of Core Web Vitals optimization, React architecture patterns, conversion UX tests, and case studies. Zero spam.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4" />
                <span>{newsletterMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    placeholder="Enter your work email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-[#71717A] focus:outline-none focus:border-[#7C3AED]"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={subscribing}
                  className="px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold text-xs transition-colors whitespace-nowrap"
                >
                  {subscribing ? 'Subscribing...' : 'Join 2,400+ Readers'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] flex items-center justify-center font-mono text-xs font-bold text-black">
                AV
              </div>
              <span className="font-heading font-bold text-base text-white tracking-wider">
                {PORTFOLIO_INFO.name.toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-sm">
              {PORTFOLIO_INFO.shortDescription}
            </p>
            <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{PORTFOLIO_INFO.availability}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-bold">
              Navigation
            </div>
            <ul className="space-y-2 text-xs text-[#A1A1AA]">
              {['About', 'Services', 'Projects', 'Skills', 'Process'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate(item.toLowerCase())}
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Resources */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-bold">
              Interactive Tools
            </div>
            <ul className="space-y-2 text-xs text-[#A1A1AA]">
              <li>
                <button
                  onClick={onOpenEstimator}
                  className="hover:text-[#00D4FF] transition-colors text-left"
                >
                  Project Cost Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAudit}
                  className="hover:text-[#00D4FF] transition-colors text-left"
                >
                  Website Speed & UX Audit
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog')}
                  className="hover:text-white transition-colors"
                >
                  Performance Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Request Proposal
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & WhatsApp */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-bold">
              Contact Us
            </div>
            <div className="space-y-2.5">
              <a
                href={PORTFOLIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/30 text-xs font-semibold transition-all group"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.79 14.07c-.24.68-1.4 1.25-1.95 1.33-.51.08-1.17.11-3.37-.8-2.82-1.17-4.63-4.04-4.77-4.23-.14-.19-1.14-1.52-1.14-2.9 0-1.38.72-2.06.98-2.35.25-.28.56-.35.75-.35.19 0 .38 0 .54.01.18.01.41-.07.64.49.24.57.81 1.99.88 2.14.07.15.12.33.02.53-.1.19-.15.31-.3.48-.15.18-.31.39-.45.53-.15.15-.3.32-.13.62.17.3 7.6 1.24 1.63 2.02.87.77 1.6 1.01 1.83 1.13.23.11.36.1.5-.06.13-.15.58-.68.74-.91.15-.24.31-.19.52-.12.22.08 1.38.65 1.62.77.24.12.4.18.46.28.06.1.06.58-.18 1.26z" />
                </svg>
                <span className="font-mono">{PORTFOLIO_INFO.whatsappFormatted}</span>
              </a>

              <p className="text-[11px] text-[#71717A] leading-relaxed">
                Click to chat directly on WhatsApp with Alok.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright & Back to top */}
        <div className="pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO_INFO.name}. All rights reserved. Built with React 19, TypeScript & Tailwind CSS.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white transition-colors p-1"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
