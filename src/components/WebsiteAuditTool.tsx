import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Loader2, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Gauge, 
  ShieldCheck, 
  Zap,
  Globe,
  RotateCcw
} from 'lucide-react';

interface AuditResult {
  overallScore: number;
  scores: {
    performance: number;
    seo: number;
    uiux: number;
    conversion: number;
  };
  summary: string;
  keyStrengths: string[];
  criticalImprovements: string[];
  recommendedTechStack: string[];
  estimatedBuildTimeline: string;
}

interface WebsiteAuditToolProps {
  onStartProjectWithAudit: (auditSummary: string) => void;
}

export const WebsiteAuditTool: React.FC<WebsiteAuditToolProps> = ({ onStartProjectWithAudit }) => {
  const [urlOrIdea, setUrlOrIdea] = useState('');
  const [focusArea, setFocusArea] = useState('General Performance & UI/UX');
  const [loading, setLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRunAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlOrIdea.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urlOrIdea, focusArea })
      });

      const data = await res.json();
      if (!res.ok || !data.audit) {
        throw new Error(data.error || 'Failed to complete audit');
      }

      setAuditResult(data.audit);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Audit service is currently busy. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sampleUrls = [
    'mybrandstartup.com',
    'slowlegacycompany.org',
    'AI SaaS MVP concept for video creators',
    'boutique-realestate-miami.com'
  ];

  return (
    <div className="bg-[#0D0D12] border border-white/10 rounded-[22px] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#00D4FF]/8 blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Audit Engine</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
          Instant Website & Project Audit
        </h3>
        <p className="text-xs sm:text-sm text-[#A1A1AA]">
          Enter your current website URL or an upcoming project concept to generate an instant architecture, Core Web Vitals, and conversion diagnosis.
        </p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleRunAudit} className="max-w-2xl mx-auto mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Globe className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="e.g. yourwebsite.com or 'B2B SaaS landing page idea'"
              value={urlOrIdea}
              onChange={(e) => setUrlOrIdea(e.target.value)}
              className="w-full bg-[#050505] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder-[#71717A] focus:outline-none focus:border-[#7C3AED] transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || !urlOrIdea.trim()}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] hover:from-[#6D28D9] hover:to-[#1D4ED8] disabled:opacity-50 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#7C3AED]/25 transition-all whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing Architecture...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Run Free Audit</span>
              </>
            )}
          </button>
        </div>

        {/* Focus selector & Quick samples */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#71717A]">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span>Try sample:</span>
            {sampleUrls.map((s, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setUrlOrIdea(s)}
                className="text-[11px] font-mono text-[#A1A1AA] hover:text-[#00D4FF] underline decoration-white/20"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px]">Focus:</span>
            <select
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value)}
              className="bg-[#12121A] border border-white/10 text-[11px] text-white rounded-lg px-2 py-1 focus:outline-none"
            >
              <option>General Performance & UI/UX</option>
              <option>Speed & Core Web Vitals</option>
              <option>Conversion Rate & Copy</option>
              <option>SEO & Semantic Structure</option>
            </select>
          </div>
        </div>
      </form>

      {/* Error state */}
      {error && (
        <div className="max-w-2xl mx-auto bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-4 rounded-xl mb-6 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Results View */}
      {auditResult && (
        <div className="max-w-4xl mx-auto bg-[#050505] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-300">
          
          {/* Top Score Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-white/8 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] p-[2px] shrink-0">
                <div className="w-full h-full bg-[#0D0D12] rounded-[14px] flex flex-col items-center justify-center">
                  <span className="text-xl font-bold font-mono text-emerald-400">
                    {auditResult.overallScore}
                  </span>
                  <span className="text-[9px] font-mono text-[#71717A] uppercase">Score</span>
                </div>
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-1">
                  Architecture Diagnostic for "{urlOrIdea}"
                </h4>
                <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-lg">
                  {auditResult.summary}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setAuditResult(null);
                setUrlOrIdea('');
              }}
              className="p-2 text-xs text-[#71717A] hover:text-white flex items-center gap-1 shrink-0 self-start sm:self-center"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* 4 Score Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#12121A] border border-white/6 rounded-xl p-3 text-center">
              <div className="text-lg font-bold font-mono text-emerald-400">{auditResult.scores.performance}/100</div>
              <div className="text-[11px] text-[#A1A1AA]">Performance</div>
            </div>
            <div className="bg-[#12121A] border border-white/6 rounded-xl p-3 text-center">
              <div className="text-lg font-bold font-mono text-emerald-400">{auditResult.scores.seo}/100</div>
              <div className="text-[11px] text-[#A1A1AA]">SEO Structure</div>
            </div>
            <div className="bg-[#12121A] border border-white/6 rounded-xl p-3 text-center">
              <div className="text-lg font-bold font-mono text-emerald-400">{auditResult.scores.uiux}/100</div>
              <div className="text-[11px] text-[#A1A1AA]">UI/UX Polish</div>
            </div>
            <div className="bg-[#12121A] border border-white/6 rounded-xl p-3 text-center">
              <div className="text-lg font-bold font-mono text-emerald-400">{auditResult.scores.conversion}/100</div>
              <div className="text-[11px] text-[#A1A1AA]">Conversion Flow</div>
            </div>
          </div>

          {/* Critical Improvements List */}
          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-[#00D4FF] mb-3 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5" />
              <span>Actionable High-Impact Improvements</span>
            </h5>
            <div className="space-y-2.5">
              {auditResult.criticalImprovements.map((imp, idx) => (
                <div key={idx} className="bg-[#12121A] border border-white/6 rounded-xl p-3.5 flex items-start gap-3 text-xs text-zinc-200">
                  <span className="w-5 h-5 rounded-full bg-[#7C3AED]/20 text-[#00D4FF] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{imp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action Strip */}
          <div className="pt-4 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#A1A1AA]">
              Recommended Stack: <span className="text-white font-mono">{auditResult.recommendedTechStack.join(' • ')}</span>
            </div>

            <button
              onClick={() => onStartProjectWithAudit(auditResult.summary)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold text-xs transition-all shadow-md shadow-[#7C3AED]/20 whitespace-nowrap"
            >
              <span>Have Alok Implement These Fixes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
