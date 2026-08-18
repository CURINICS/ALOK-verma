import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowUpRight, Code, MessageSquare } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenEstimator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenEstimator
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Process', id: 'process' },
    { label: 'Estimator', id: 'estimator' },
    { label: 'Blog', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Zone - Single Line Contract */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-lg p-1"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] via-[#2563EB] to-[#00D4FF] p-[1px] flex items-center justify-center">
              <div className="w-full h-full bg-[#0D0D12] rounded-[7px] flex items-center justify-center">
                <span className="font-mono text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#00D4FF]">
                  AV
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-base text-white tracking-wider group-hover:text-[#00D4FF] transition-colors whitespace-nowrap">
                {PORTFOLIO_INFO.name.toUpperCase()}
              </span>
              <span className="text-[10px] font-mono tracking-widest text-[#A1A1AA] uppercase">
                Web Builder
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links - Single line */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0D0D12]/70 border border-white/8 rounded-full px-3 py-1.5 backdrop-blur-md">
            {navItems.slice(0, 7).map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#7C3AED]/20 text-[#00D4FF] border border-[#7C3AED]/40 shadow-sm'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => handleNavClick('blog')}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap ${
                activeSection === 'blog'
                  ? 'bg-[#7C3AED]/20 text-[#00D4FF] border border-[#7C3AED]/40 shadow-sm'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
              }`}
            >
              Blog
            </button>
          </nav>

          {/* Action Zone */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenEstimator}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white bg-[#12121A] hover:bg-[#181824] border border-white/10 px-3.5 py-2 rounded-xl transition-all whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>Project Calculator</span>
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#2563EB] hover:from-[#6D28D9] hover:to-[#1D4ED8] px-4 py-2 rounded-xl transition-all shadow-md shadow-[#7C3AED]/20 hover:shadow-[#7C3AED]/30 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Let's Talk</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#A1A1AA] hover:text-white rounded-lg bg-[#0D0D12] border border-white/10"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 pb-4 border-t border-white/10 bg-[#0D0D12]/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#7C3AED]/25 text-[#00D4FF] border border-[#7C3AED]/30'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenEstimator();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2 text-xs font-medium text-white bg-[#181824] border border-white/10 rounded-xl"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>Instant Project Calculator</span>
              </button>
              
              <div className="flex items-center justify-between px-2 pt-1 text-[11px] text-[#71717A]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  WhatsApp Available
                </span>
                <a
                  href={PORTFOLIO_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:underline font-mono font-medium"
                >
                  {PORTFOLIO_INFO.whatsappFormatted}
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
