import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { ProjectPreviewModal } from './components/ProjectPreviewModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Skills } from './components/Skills';
import { Process } from './components/Process';
import { ProjectEstimator } from './components/ProjectEstimator';
import { WebsiteAuditTool } from './components/WebsiteAuditTool';
import { Testimonials } from './components/Testimonials';
import { Blog } from './components/Blog';
import { BlogPostModal } from './components/BlogPostModal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Project, Service, BlogPost } from './data/portfolioData';
import { Sparkles, X } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  
  // Modals & previews
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [caseStudyProject, setCaseStudyProject] = useState<Project | null>(null);
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  // Proposal prefill payload passed from estimator or audit
  const [contactPrefill, setContactPrefill] = useState<{
    projectType?: string;
    budget?: string;
    timeline?: string;
    message?: string;
    estimatedScope?: any;
  } | null>(null);

  // Intersection observer for navbar active section indicator
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'projects', 'skills', 'process', 'estimator', 'blog', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: Service) => {
    setContactPrefill({
      projectType: service.title,
      budget: service.startingPrice + '+',
      timeline: service.timeline,
      message: `Hi Alok, I am interested in your ${service.title} package (${service.subtitle}). Let's discuss requirements and next steps.`
    });
    scrollToSection('contact');
  };

  const handleApplyEstimate = (estimateData: {
    projectType: string;
    pages: number;
    timeline: string;
    estimatedCost: number;
    estimatedDays: number;
    selectedAddons: string[];
  }) => {
    setContactPrefill({
      projectType: estimateData.projectType,
      budget: `$${estimateData.estimatedCost.toLocaleString()}`,
      timeline: estimateData.timeline,
      message: `Hi Alok, I calculated an estimate of $${estimateData.estimatedCost.toLocaleString()} for a ${estimateData.pages}-page ${estimateData.projectType} with addons: ${estimateData.selectedAddons.join(', ')}. Turnaround: ~${estimateData.estimatedDays} days.`,
      estimatedScope: estimateData
    });
    scrollToSection('contact');
  };

  const handleStartWithAudit = (auditSummary: string) => {
    setAuditModalOpen(false);
    setContactPrefill({
      projectType: 'Website Redesign & Speed Optimization',
      message: `Hi Alok, I ran an audit through your diagnostic tool: "${auditSummary}". I'd like to implement these improvements and optimize my website's speed and conversion rate.`
    });
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FFFFFF] font-sans selection:bg-[#7C3AED]/40 selection:text-white relative">
      
      {/* Sticky Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenEstimator={() => scrollToSection('estimator')}
      />

      {/* Hero Section */}
      <main>
        <Hero
          onExploreWork={() => scrollToSection('projects')}
          onStartProject={() => scrollToSection('contact')}
          onOpenEstimator={() => scrollToSection('estimator')}
          onOpenAudit={() => setAuditModalOpen(true)}
        />

        {/* About Section */}
        <About
          onExploreWork={() => scrollToSection('projects')}
          onContactClick={() => scrollToSection('contact')}
        />

        {/* Services Section */}
        <Services
          onSelectService={handleSelectService}
          onOpenEstimator={() => scrollToSection('estimator')}
        />

        {/* Selected Work / Projects Section */}
        <Projects
          onOpenPreview={(p) => setPreviewProject(p)}
          onOpenCaseStudy={(p) => setCaseStudyProject(p)}
          onContactClick={() => scrollToSection('contact')}
        />

        {/* Technical Skills & Architecture Matrix */}
        <Skills />

        {/* 5-Step Workflow Process */}
        <Process onStartProject={() => scrollToSection('contact')} />

        {/* Interactive Dynamic Project Cost Estimator */}
        <ProjectEstimator onApplyEstimateToContact={handleApplyEstimate} />

        {/* Audit Tool Section (Inline feature callout) */}
        <section className="py-16 bg-[#050505] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <WebsiteAuditTool onStartProjectWithAudit={handleStartWithAudit} />
          </div>
        </section>

        {/* Client Testimonials & Social Proof */}
        <Testimonials onStartProject={() => scrollToSection('contact')} />

        {/* SEO & Knowledge Dispatches Blog */}
        <Blog onReadPost={(post) => setReadingPost(post)} />

        {/* Contact & Proposal Form with FAQs */}
        <Contact prefillData={contactPrefill} />
      </main>

      {/* Footer & Newsletter */}
      <Footer
        onNavigate={scrollToSection}
        onOpenEstimator={() => scrollToSection('estimator')}
        onOpenAudit={() => setAuditModalOpen(true)}
      />

      {/* Project Interactive Preview Modal */}
      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
        onOpenCaseStudy={(p) => {
          setPreviewProject(null);
          setCaseStudyProject(p);
        }}
        onContactClick={() => {
          setPreviewProject(null);
          scrollToSection('contact');
        }}
      />

      {/* Project Case Study Deep-Dive Modal */}
      <CaseStudyModal
        project={caseStudyProject}
        onClose={() => setCaseStudyProject(null)}
        onOpenPreview={(p) => {
          setCaseStudyProject(null);
          setPreviewProject(p);
        }}
        onContactClick={() => {
          setCaseStudyProject(null);
          scrollToSection('contact');
        }}
      />

      {/* Blog Article Reader Modal */}
      <BlogPostModal
        post={readingPost}
        onClose={() => setReadingPost(null)}
        onStartProject={() => {
          setReadingPost(null);
          scrollToSection('contact');
        }}
      />

      {/* Standalone Quick Audit Modal */}
      {auditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0D0D12] border border-white/15 rounded-[22px] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8">
            <button
              onClick={() => setAuditModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-[#A1A1AA] hover:text-white bg-white/5 hover:bg-white/10 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <WebsiteAuditTool onStartProjectWithAudit={handleStartWithAudit} />
          </div>
        </div>
      )}

    </div>
  );
}
