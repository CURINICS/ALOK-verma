import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowUpRight, 
  Eye, 
  BookOpen, 
  TrendingUp, 
  ExternalLink,
  Layers,
  Zap,
  Code
} from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';

interface ProjectsProps {
  onOpenPreview: (project: Project) => void;
  onOpenCaseStudy: (project: Project) => void;
  onContactClick: () => void;
}

export const Projects: React.FC<ProjectsProps> = ({
  onOpenPreview,
  onOpenCaseStudy,
  onContactClick,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'SaaS', 'Business', 'Agency', 'Real Estate', 'Web Application', 'E-Commerce'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative bg-[#050505] border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#00D4FF]/8 blur-[160px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12121A] border border-white/10 text-xs font-mono text-[#00D4FF] uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Featured Web Projects
            </h2>
            <p className="text-base text-[#A1A1AA] max-w-xl">
              A collection of modern digital experiences built with creativity, modern code architecture, and high conversion design.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#0D0D12] border border-white/8 p-1 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-[#7C3AED]/20 font-semibold'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetrical Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`bg-[#0D0D12] border border-white/8 hover:border-white/20 rounded-[22px] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-black/80 group relative ${
                idx === 0 && selectedCategory === 'All' ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Large Project Visual / Interactive Preview Frame */}
                <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#12121A]">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-transparent to-black/30" />

                  {/* Top floating badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#0D0D12]/90 backdrop-blur-md text-white border border-white/10 uppercase tracking-wider">
                      {project.category}
                    </span>

                    <div className="flex items-center gap-2">
                      {project.metrics[0] && (
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-500/40">
                          {project.metrics[0].value}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Hover Quick Action Buttons */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
                    <button
                      onClick={() => onOpenPreview(project)}
                      className="px-4 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-[#7C3AED]/30 transition-transform active:scale-95 whitespace-nowrap"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Interactive Preview</span>
                    </button>

                    <button
                      onClick={() => onOpenCaseStudy(project)}
                      className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold flex items-center gap-2 backdrop-blur-md border border-white/20 transition-transform active:scale-95 whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Case Study</span>
                    </button>
                  </div>
                </div>

                {/* Card Information */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00D4FF] transition-colors font-heading">
                      {project.name}
                    </h3>
                    <span className="text-xs font-mono text-[#A1A1AA]">
                      {project.tagline}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#12121A] text-zinc-300 border border-white/6"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Action Footer */}
              <div className="px-6 sm:px-7 pb-6 pt-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/6 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenPreview(project)}
                    className="text-xs font-semibold text-white hover:text-[#00D4FF] flex items-center gap-1 transition-colors"
                  >
                    <span>View Live Simulation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => onOpenCaseStudy(project)}
                  className="text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Deep Dive Breakdown →
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Callout box to start a project */}
        <div className="bg-gradient-to-r from-[#0D0D12] via-[#12121A] to-[#0D0D12] border border-white/10 rounded-[22px] p-8 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-white mb-2">
            Have a Specific Website or Web App In Mind?
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mb-6 max-w-lg mx-auto">
            Whether you need an MVP launched in 10 days or a complete enterprise brand redesign, I will build it with craftsmanship.
          </p>
          <button
            onClick={onContactClick}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white text-xs font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#7C3AED]/25"
          >
            <span>Discuss Your Timeline & Scope</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
