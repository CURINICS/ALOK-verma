export interface Project {
  id: string;
  name: string;
  category: 'SaaS' | 'Business' | 'Web Application' | 'E-Commerce' | 'Real Estate' | 'Agency';
  tagline: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  accentColor: string;
  image: string;
  mockupData: {
    heroTitle: string;
    heroSubtitle: string;
    ctaText: string;
    stats: { label: string; value: string }[];
    previewType: 'dashboard' | 'ecommerce' | 'landing' | 'property';
  };
  caseStudy: {
    challenge: string;
    solution: string;
    architecture: string[];
    results: string[];
  };
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'code' | 'layout' | 'building' | 'palette' | 'refresh' | 'zap';
  benefits: string[];
  deliverables: string[];
  startingPrice: string;
  timeline: string;
  badge?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string[];
  category: 'Web Performance' | 'UI/UX Design' | 'Architecture' | 'SEO & Conversions';
  readTime: string;
  publishedDate: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  tags: string[];
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0-100
    experience: string;
    icon: string;
    highlight?: boolean;
  }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectType: string;
  result: string;
}

export const PORTFOLIO_INFO = {
  name: "Alok Verma",
  role: "Web Builder & Digital Experience Creator",
  tagline: "I Build Digital Experiences.",
  shortDescription: "I build modern, responsive and high-performance websites for businesses, creators and startups.",
  fullBio: "I'm Alok Verma, a dedicated Web Builder focused on engineering modern digital experiences. I merge clean design aesthetics, performance optimization, and robust web standards to craft websites that captivate users and convert visitors into loyal clients.",
  whatsapp: "+919198860914",
  whatsappFormatted: "+91 91988 60914",
  whatsappUrl: "https://wa.me/919198860914?text=Hi%20Alok,%20I'm%20interested%20in%20building%20a%20website%20project.",
  location: "Global Remote",
  availability: "Available for new projects",
  experienceYears: "5+",
  projectsDelivered: "60+",
  clientSatisfaction: "99.4%",
  averageLighthouse: "99/100"
};

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Website Development",
    subtitle: "Custom-built, high-speed digital engines.",
    description: "Modern, responsive and professional websites engineered from the ground up for businesses, creators and startups.",
    icon: "code",
    benefits: [
      "Built with React, Next.js, and TypeScript",
      "Sub-second page load speeds",
      "Mobile-first responsive architecture",
      "Scalable & clean maintainable code"
    ],
    deliverables: ["Full Source Code", "Custom Components", "CMS or Headless Backend", "Hosting & SSL Setup", "Documentation"],
    startingPrice: "$1,490",
    timeline: "2-3 weeks",
    badge: "Most Popular"
  },
  {
    id: "landing-pages",
    title: "High-Converting Landing Pages",
    subtitle: "Turn traffic into paying customers.",
    description: "High-quality landing pages designed to present products, services, and software launches with irresistible clarity.",
    icon: "layout",
    benefits: [
      "Psychology-backed conversion layout",
      "Cinematic hero sections & micro-interactions",
      "Interactive calculators and lead magnets",
      "A/B test ready structures"
    ],
    deliverables: ["Responsive Landing Page", "Interactive Lead Forms", "Analytics & Pixel Tracking", "Speed Optimization"],
    startingPrice: "$890",
    timeline: "7-10 days",
    badge: "Fast Turnaround"
  },
  {
    id: "business-sites",
    title: "Business Websites",
    subtitle: "Establish commanding brand authority.",
    description: "Professional websites that help established companies and ambitious startups build trust, elevate brand value, and attract high-ticket clients.",
    icon: "building",
    benefits: [
      "Tailored to corporate brand identity",
      "Integrated booking and lead funnel",
      "Multi-page architecture with SEO foundation",
      "Easy-to-edit content system"
    ],
    deliverables: ["5-12 Custom Pages", "Lead Capture & CRM Hooks", "SEO Schema Markup", "Staff Training Guide"],
    startingPrice: "$2,200",
    timeline: "3-4 weeks"
  },
  {
    id: "ui-ux",
    title: "UI/UX & Product Design",
    subtitle: "Clean, intuitive interfaces users love.",
    description: "Clean and intuitive digital interfaces focused on frictionless usability, accessible typography, and distinctive visual identity.",
    icon: "palette",
    benefits: [
      "Figma interactive prototypes",
      "Design systems & component tokens",
      "Dark mode and high-contrast accessibility",
      "User journey mapping & usability testing"
    ],
    deliverables: ["Figma Design Files", "Interactive Prototype", "UI Kit & Assets", "Developer Handoff Specs"],
    startingPrice: "$1,200",
    timeline: "1-2 weeks"
  },
  {
    id: "redesign",
    title: "Website Redesign & Modernization",
    subtitle: "Transform outdated sites into modern powerhouses.",
    description: "Transform slow, dated legacy websites into modern, responsive, hyper-fast digital experiences that delight today's users.",
    icon: "refresh",
    benefits: [
      "Preserve existing SEO rankings & URLs",
      "Modernize branding and visual UI",
      "Dramatically improve mobile experience",
      "Boost conversion rates by up to 200%"
    ],
    deliverables: ["UX Audit & Gap Analysis", "Modern Design Facelift", "Code Migration", "301 Redirect Strategy"],
    startingPrice: "$1,650",
    timeline: "2-3 weeks"
  },
  {
    id: "optimization",
    title: "Performance & SEO Optimization",
    subtitle: "Reach 100/100 Google Lighthouse scores.",
    description: "Improve website speed, responsiveness, accessibility, search ranking structure, and overall technical performance.",
    icon: "zap",
    benefits: [
      "Target 95-100 Core Web Vitals",
      "Asset compression & image optimization",
      "Structured JSON-LD Schema & Meta tags",
      "Lower bounce rates & higher Google ranking"
    ],
    deliverables: ["Comprehensive Speed Audit", "Code & Asset Minification", "SEO Architecture Optimization", "Before/After Report"],
    startingPrice: "$650",
    timeline: "3-5 days"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "omniflow-ai",
    name: "OmniFlow AI",
    category: "SaaS",
    tagline: "Next-gen AI Workflow Automation Platform",
    description: "A futuristic landing page and dashboard interface for an autonomous generative AI workspace.",
    longDescription: "OmniFlow AI needed a cinematic, high-converting product showcase and interactive node-canvas demo that communicates complex artificial intelligence workflows with elegance and simplicity.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Motion", "Vite", "Canvas API"],
    features: [
      "Interactive visual workflow builder simulation",
      "Real-time dark mode HUD interface",
      "Sub-second page transitions",
      "Custom responsive metrics dashboard"
    ],
    metrics: [
      { label: "Conversion Rate", value: "+44.2%" },
      { label: "Lighthouse Score", value: "99/100" },
      { label: "Time on Page", value: "3m 42s" }
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    accentColor: "#7C3AED",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    mockupData: {
      heroTitle: "Automate Complex AI Chains In Seconds",
      heroSubtitle: "Connect LLMs, vector search, and webhooks with visual nodes.",
      ctaText: "Start Building Free",
      stats: [
        { label: "Active Pipelines", value: "142,000+" },
        { label: "Latency", value: "48ms" },
        { label: "Uptime", value: "99.99%" }
      ],
      previewType: "dashboard"
    },
    caseStudy: {
      challenge: "The client had a sophisticated AI product but struggled to explain its capability without overwhelming visitors with dense technical jargon.",
      solution: "Engineered an interactive live workflow canvas right on the hero section allowing visitors to drag and connect sample trigger-action nodes, demonstrating immediate value in under 5 seconds.",
      architecture: [
        "Component-driven React architecture with strict TypeScript contracts",
        "Tailwind CSS v4 with optimized CSS custom property design tokens",
        "Hardware-accelerated Framer animations with reduced-motion fallbacks"
      ],
      results: [
        "44.2% increase in signup conversion rate within 30 days of launch",
        "99/100 Performance, 100/100 SEO on Google PageSpeed Insights",
        "Featured on ProductHunt #1 Product of the Day"
      ]
    }
  },
  {
    id: "apex-capital",
    name: "Apex Capital Partners",
    category: "Business",
    tagline: "High-Ticket Private Wealth & FinTech Platform",
    description: "A premium business website focused on institutional trust, executive branding, and investor relations.",
    longDescription: "Apex Capital required a bespoke digital experience reflecting exclusivity, institutional security, and modern financial intelligence for ultra-high-net-worth investors.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Chart.js", "TypeScript"],
    features: [
      "Interactive portfolio yield modeling calculator",
      "Gated investor portal authentication flow",
      "Real-time market indices ticker bar",
      "Executive team bio modal cards"
    ],
    metrics: [
      { label: "Inbound Leads", value: "+180%" },
      { label: "Avg Deal Size", value: "$2.5M" },
      { label: "Bounce Rate", value: "24.1%" }
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    accentColor: "#2563EB",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    mockupData: {
      heroTitle: "Precision Wealth Architecture for Tomorrow",
      heroSubtitle: "Managing $4.8B in multi-asset growth and venture syndications.",
      ctaText: "Request Private Access",
      stats: [
        { label: "AUM", value: "$4.8B" },
        { label: "Internal Rate of Return", value: "23.4%" },
        { label: "Global Offices", value: "6" }
      ],
      previewType: "landing"
    },
    caseStudy: {
      challenge: "The firm's 7-year-old WordPress website projected an outdated image that failed to resonate with tech-forward family offices and venture partners.",
      solution: "Rebuilt the entire presence with an ultra-clean dark luxury aesthetic, interactive portfolio growth visualizers, and bank-grade SSL security compliance.",
      architecture: [
        "Modern responsive layouts optimized for 4K desktop and mobile viewports",
        "Dynamic SVG financial chart rendering with smooth easing curves",
        "Server-rendered static pages with zero client-side hydration bloat"
      ],
      results: [
        "180% surge in qualified high-net-worth inbound inquiries",
        "Average time on site increased from 42s to 4m 15s",
        "Secured $65M in new institutional commitments within 60 days"
      ]
    }
  },
  {
    id: "verve-studio",
    name: "Verve Creative Studio",
    category: "Agency",
    tagline: "Award-Winning 3D & Digital Brand Experience",
    description: "An ultra-minimalist, editorial agency portfolio showcasing brand design and motion graphics.",
    longDescription: "Verve Studio wanted an avant-garde digital showcase that breaks out of standard cookie-cutter layouts while preserving flawless accessibility and fast loading speeds.",
    technologies: ["React", "WebGL", "TypeScript", "Tailwind CSS", "Motion"],
    features: [
      "Custom cursor magnetic hover effects",
      "Fluid horizontal case study showcase rail",
      "Dynamic interactive color palette switcher",
      "Sound design audio feedback toggles"
    ],
    metrics: [
      { label: "Awwwards Nominee", value: "Site of the Day" },
      { label: "Performance", value: "98/100" },
      { label: "Page Load", value: "0.6s" }
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    accentColor: "#00D4FF",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    mockupData: {
      heroTitle: "We Shape Brands That Command Culture",
      heroSubtitle: "Digital experiences, 3D identity systems, and high-impact campaigns.",
      ctaText: "Explore Archive",
      stats: [
        { label: "Design Awards", value: "19" },
        { label: "Brand Partners", value: "48+" },
        { label: "Global Reach", value: "14M" }
      ],
      previewType: "landing"
    },
    caseStudy: {
      challenge: "Creating an artistic agency experience with complex interactions that still loads instantly without sluggish 10MB 3D model downloads.",
      solution: "Implemented lightweight CSS hardware-accelerated transforms, selective asset streaming, and progressive image decoding techniques.",
      architecture: [
        "Zero-dependency custom physics scroll hooks",
        "Responsive glassmorphic UI components with fallback contrast guarantees",
        "Optimized WebP image delivery pipeline"
      ],
      results: [
        "Earned Awwwards Site of the Day honors",
        "0.6s initial page load time despite rich visuals",
        "Signed 8 international brand contracts in the first quarter"
      ]
    }
  },
  {
    id: "estatenexus",
    name: "EstateNexus Prime",
    category: "Real Estate",
    tagline: "Modern Architectural Property Presentation",
    description: "A luxury property discovery platform with interactive virtual tour showcases and floorplan exploration.",
    longDescription: "EstateNexus is a boutique real estate platform designed to showcase architectural masterpieces with immersive floorplan toggles, neighborhood intelligence, and private viewing booking.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Leaflet", "Lucide"],
    features: [
      "High-resolution interactive floorplan viewer",
      "Mortgage & investment yield calculator",
      "Interactive neighborhood amenity radar",
      "Instant WhatsApp & Calendar tour scheduler"
    ],
    metrics: [
      { label: "Tour Bookings", value: "+220%" },
      { label: "Listing Views", value: "850K" },
      { label: "Avg Session", value: "4m 50s" }
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    accentColor: "#10B981",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    mockupData: {
      heroTitle: "Architectural Marvels & Sanctuary Estates",
      heroSubtitle: "Curated residential acquisitions across prime coastal destinations.",
      ctaText: "Schedule Private Viewing",
      stats: [
        { label: "Portfolio Value", value: "$320M" },
        { label: "Avg Days on Market", value: "14" },
        { label: "Verified Listings", value: "94" }
      ],
      previewType: "property"
    },
    caseStudy: {
      challenge: "High-end real estate buyers were leaving traditional listing sites due to cluttered ads, slow galleries, and low-res photos.",
      solution: "Designed an editorial, distraction-free property portal with full-bleed architectural gallery previews and integrated booking.",
      architecture: [
        "Custom image carousel with gesture swipe support",
        "Live interactive mortgage amortization calculation engine",
        "Modular JSON schema for rapid MLS listing syncing"
      ],
      results: [
        "Property viewing bookings increased by 220%",
        "Reduced bounce rate to under 18%",
        "3 multi-million dollar estates closed directly via online inquiries"
      ]
    }
  },
  {
    id: "lumina-health",
    name: "Lumina Health Portal",
    category: "Web Application",
    tagline: "Modern Patient-First Telehealth & Health Dashboard",
    description: "An intuitive web application for instant specialist consultations, prescription tracking, and biometric telemetry.",
    longDescription: "Lumina Health required an accessible, HIPAA-compliant patient dashboard and booking workflow that empowers users to manage appointments, vitals, and lab results seamlessly.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "REST API", "Chart.js"],
    features: [
      "Interactive appointment scheduler with real-time slot sync",
      "Biometric trends visualizer with health alerts",
      "High-contrast WCAG AAA accessibility mode",
      "Digital prescription refill requests"
    ],
    metrics: [
      { label: "Patient Adoption", value: "96%" },
      { label: "Support Tickets", value: "-58%" },
      { label: "Accessibility Score", value: "100/100" }
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    accentColor: "#00D4FF",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    mockupData: {
      heroTitle: "Connected Care at the Speed of Life",
      heroSubtitle: "Consult board-certified specialists within 15 minutes, 24/7.",
      ctaText: "Find a Doctor",
      stats: [
        { label: "Patients Served", value: "85,000+" },
        { label: "Avg Wait Time", value: "4.2 min" },
        { label: "Satisfaction", value: "4.9/5.0" }
      ],
      previewType: "dashboard"
    },
    caseStudy: {
      challenge: "Patients found previous healthcare portals confusing and intimidating on mobile phones.",
      solution: "Crafted a simplified, high-clarity user flow with friendly microcopy, clear step indicators, and instant confirmation notifications.",
      architecture: [
        "Strict WCAG 2.1 AAA accessible color and typography scales",
        "Zero-layout-shift UI components",
        "Optimized mobile touch targets (≥48px)"
      ],
      results: [
        "Patient digital adoption jumped to 96%",
        "Customer support phone calls regarding booking dropped by 58%",
        "Appointed as benchmark UI design in digital health industry"
      ]
    }
  },
  {
    id: "aura-luxury",
    name: "Aura Artisan Goods",
    category: "E-Commerce",
    tagline: "Minimalist High-End Commerce Experience",
    description: "A fast e-commerce storefront for handcrafted luxury timepieces and sustainable leather accessories.",
    longDescription: "Aura sought a bespoke digital boutique that tells the story of craft mastery while maximizing checkout conversion with instant cart drawers and express checkout.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Stripe API", "Vite"],
    features: [
      "Slide-over slide cart with free shipping progress bar",
      "360-degree product image zoom and color selector",
      "Instant real-time currency converter",
      "One-tap Apple Pay and Google Pay integration"
    ],
    metrics: [
      { label: "Checkout Completion", value: "+38%" },
      { label: "Average Order Value", value: "$340" },
      { label: "Page Speed Index", value: "0.8s" }
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    accentColor: "#7C3AED",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    mockupData: {
      heroTitle: "Timepieces Crafted for Generations",
      heroSubtitle: "Hand-assembled Swiss movements encased in aerospace-grade titanium.",
      ctaText: "View Collection",
      stats: [
        { label: "Limited Editions", value: "300 units" },
        { label: "Warranty", value: "Lifetime" },
        { label: "Global Express", value: "2-3 days" }
      ],
      previewType: "ecommerce"
    },
    caseStudy: {
      challenge: "The brand was losing high-intent buyers due to sluggish multi-step checkout processes.",
      solution: "Engineered a streamlined, 1-step slide-out checkout with instant stock validation and real-time shipping calculation.",
      architecture: [
        "Optimized client-side state management for cart synchronization",
        "Micro-animations for product adds and coupon applications",
        "Aggressive image caching and webp responsive srcset"
      ],
      results: [
        "Checkout completion surged by 38%",
        "Average order value increased from $240 to $340 with bundle recommendations",
        "Zero cart abandonment due to page load delay"
      ]
    }
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    description: "Building responsive, modern, component-driven client experiences.",
    skills: [
      { name: "React 19 & Next.js", level: 96, experience: "5 years", icon: "react", highlight: true },
      { name: "TypeScript", level: 94, experience: "4 years", icon: "ts", highlight: true },
      { name: "Tailwind CSS & CSS Grid", level: 98, experience: "5 years", icon: "tailwind", highlight: true },
      { name: "HTML5 Semantic & WCAG AA", level: 99, experience: "6 years", icon: "html" },
      { name: "Framer Motion & Web Animations", level: 92, experience: "4 years", icon: "motion" },
      { name: "State Management & React Hooks", level: 95, experience: "5 years", icon: "code" }
    ]
  },
  {
    title: "Design & User Experience",
    description: "Crafting distinct visual hierarchies, typography, and design systems.",
    skills: [
      { name: "UI/UX & Product Design", level: 93, experience: "5 years", icon: "palette", highlight: true },
      { name: "Figma & Design Tokens", level: 95, experience: "4 years", icon: "figma", highlight: true },
      { name: "Responsive & Mobile-First", level: 99, experience: "6 years", icon: "mobile" },
      { name: "Typography & Layout Math", level: 94, experience: "5 years", icon: "type" },
      { name: "Micro-interactions & Polish", level: 91, experience: "4 years", icon: "sparkles" },
      { name: "Dark Theme & Glassmorphism", level: 96, experience: "4 years", icon: "moon" }
    ]
  },
  {
    title: "Performance & SEO Mastery",
    description: "Optimizing for Google Core Web Vitals, sub-second speeds, and search ranks.",
    skills: [
      { name: "Lighthouse 100/100 Optimization", level: 98, experience: "5 years", icon: "gauge", highlight: true },
      { name: "Core Web Vitals (LCP, FID, CLS)", level: 96, experience: "4 years", icon: "zap", highlight: true },
      { name: "On-Page SEO & Schema JSON-LD", level: 92, experience: "4 years", icon: "search" },
      { name: "Asset Compression & WebP/AVIF", level: 95, experience: "5 years", icon: "image" },
      { name: "Code Splitting & Bundle Size Reduction", level: 94, experience: "4 years", icon: "minimize" },
      { name: "Accessibility (WCAG 2.1 AA/AAA)", level: 93, experience: "4 years", icon: "check" }
    ]
  },
  {
    title: "Tools, Backend & Architecture",
    description: "Modern workflows, API integrations, and cloud deployments.",
    skills: [
      { name: "REST & GraphQL API Integration", level: 94, experience: "5 years", icon: "api", highlight: true },
      { name: "Node.js & Express / Serverless", level: 90, experience: "4 years", icon: "server" },
      { name: "Git, GitHub & CI/CD Pipelines", level: 95, experience: "5 years", icon: "git" },
      { name: "Vite, Turbopack, Webpack", level: 94, experience: "4 years", icon: "bolt" },
      { name: "Cloudflare, Vercel, Netlify, GCP", level: 92, experience: "4 years", icon: "cloud" },
      { name: "CMS Integration (Sanity, Strapi)", level: 89, experience: "3 years", icon: "database" }
    ]
  }
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    name: "Discovery & Blueprint",
    tagline: "Understanding your vision & audience",
    description: "We dive deep into your business goals, target clients, competitive landscape, and key conversion metrics. We map out the site architecture, sitemap, and core user journeys.",
    deliverables: ["Project Blueprint & Sitemap", "Technical Spec & Tech Stack Selection", "Timeline & Milestone Roadmap"],
    timeline: "2-3 days"
  },
  {
    step: "02",
    name: "UI/UX & Interactive Wireframes",
    tagline: "Designing with purpose and personality",
    description: "I craft clean, high-fidelity visual mockups and design systems in Figma. Every screen is designed for high contrast, legible typography, and emotional resonance before writing code.",
    deliverables: ["Figma Design Mockups", "Design System & Component Tokens", "Interactive Clickable Prototype"],
    timeline: "4-7 days"
  },
  {
    step: "03",
    name: "Clean Code Development",
    tagline: "Pixel-perfect, component-driven engineering",
    description: "Bringing the designs to life using modern React, TypeScript, and Tailwind CSS. The codebase is organized with strict type safety, modular components, and fluid animations.",
    deliverables: ["Fully Functional Web Application", "Interactive Micro-interactions", "Responsive Across 100% of Screen Sizes"],
    timeline: "7-14 days"
  },
  {
    step: "04",
    name: "Speed, SEO & QA Optimization",
    tagline: "Benchmarking for peak performance",
    description: "Rigorous testing across browsers and real mobile devices. We optimize image assets, configure structured Schema.org data, minify bundles, and aim for 95-100 Lighthouse scores.",
    deliverables: ["Lighthouse 95-100 Performance Audit", "Technical SEO & Social OpenGraph Tags", "Cross-Browser Compatibility Test"],
    timeline: "2-4 days"
  },
  {
    step: "05",
    name: "Deployment & Growth Handover",
    tagline: "Seamless launch and ongoing success",
    description: "We deploy your project to high-speed global CDNs (Cloudflare / Vercel), configure custom domains and SSL, setup analytics, and provide video walkthroughs so you have full control.",
    deliverables: ["Live Production Deployment", "Admin / Source Code Handover", "30 Days Free Post-Launch Support"],
    timeline: "1-2 days"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "lighthouse-100-guide",
    title: "How to Achieve 100/100 Lighthouse Performance Scores on Modern React Websites",
    slug: "achieve-100-lighthouse-react",
    summary: "A practical, battle-tested engineering guide to sub-second load times, eliminating layout shifts (CLS), and optimizing Next.js and Vite bundles.",
    content: [
      "In the modern web landscape, every 100 milliseconds of latency costs businesses 1% in revenue. Yet many websites remain bogged down with multiple megabytes of uncompressed JavaScript, unoptimized hero images, and blocking render scripts.",
      "### 1. Image Optimization & Next-Gen Formats",
      "Images consistently account for 60-80% of total page payload. By serving WebP or AVIF formats, defining explicit width and height attributes to eliminate Cumulative Layout Shift (CLS), and loading non-critical images lazily, you immediately eliminate the largest performance bottleneck.",
      "### 2. Critical CSS & Zero-Bloat Utility Frameworks",
      "Using Tailwind CSS ensures that your production CSS stylesheet rarely exceeds 15-25KB, because classes are purged based on actual usage. This ensures critical CSS arrives in the initial TCP packet.",
      "### 3. Font Loading Strategy",
      "Always preload your primary display and body fonts using `font-display: swap`. Self-host fonts or utilize preconnect tags to Google Fonts to prevent invisible text during font loading (FOIT).",
      "### 4. Code Splitting & Dynamic Imports",
      "Never load complex interactive modals, heavy chart libraries, or 3D canvases on the initial viewport render. Dynamically import them only when user interaction or scroll triggers their visibility."
    ],
    category: "Web Performance",
    readTime: "6 min read",
    publishedDate: "August 2026",
    author: {
      name: "Alok Verma",
      role: "Web Builder",
      avatar: "AV"
    },
    tags: ["React", "Performance", "Lighthouse", "Core Web Vitals", "Optimization"],
    featured: true
  },
  {
    id: "web-design-that-converts",
    title: "The 2026 Web Design Blueprint: What Actually Converts Visitors Into Clients",
    slug: "web-design-blueprint-conversion",
    summary: "Why subtle aesthetics, clear single-line controls, calibrated contrast, and uncluttered layouts beat flashy decorative templates every single time.",
    content: [
      "Great web design is not about piling up decorative gradients, synthetic 3D avatars, or distracting background animations. It is about removing friction between the visitor's desire and your solution.",
      "### 1. Visual Hierarchy & Typographic Restraint",
      "A visitor's eyes decide whether to stay on your page within 50 milliseconds. A high-contrast Space Grotesk headline paired with a calm, legible Inter body text creates immediate authority and trust.",
      "### 2. Single-Line Interactive Controls",
      "Controls inside buttons, pills, chips, and badges must never wrap vertically. When a button text wraps, it breaks the spatial rhythm and signals poor craftsmanship.",
      "### 3. Proof Over Promises",
      "Replace generic marketing hype with concrete proof: show real interactive interface previews, measurable metrics (+44% conversion lift, 0.4s load time), and transparent process timelines."
    ],
    category: "UI/UX Design",
    readTime: "5 min read",
    publishedDate: "July 2026",
    author: {
      name: "Alok Verma",
      role: "Web Builder",
      avatar: "AV"
    },
    tags: ["UI/UX", "Conversion Rate", "Design Systems", "Typography"],
    featured: false
  },
  {
    id: "seo-architecture-startups",
    title: "Technical SEO & Semantic Web Architecture for High-Growth Startups",
    slug: "technical-seo-architecture-startups",
    summary: "How to structure clean HTML5 semantics, JSON-LD Schema markup, and OpenGraph tags to dominate Google search results organically.",
    content: [
      "Organic search traffic is one of the highest-ROI acquisition channels for any digital business. However, search engines index websites based on semantic code structure, not visual presentation.",
      "### 1. Proper Heading Hierarchies (H1 to H6)",
      "Ensure each page possesses exactly one authoritative `<h1>` tag containing primary target keywords, followed logically by `<h2>` and `<h3>` section headers without skipping levels.",
      "### 2. Structured JSON-LD Schema Markup",
      "Adding structured Schema.org data for Organization, WebSite, Article, and ProfessionalService enables Google to display rich snippets, star ratings, and knowledge graph panels in search results.",
      "### 3. Canonical URLs and OpenGraph Protocol",
      "Always declare canonical links to prevent duplicate content penalties and configure high-resolution OpenGraph cards for dynamic social sharing across X, LinkedIn, and messaging apps."
    ],
    category: "SEO & Conversions",
    readTime: "7 min read",
    publishedDate: "June 2026",
    author: {
      name: "Alok Verma",
      role: "Web Builder",
      avatar: "AV"
    },
    tags: ["SEO", "Semantic HTML", "Schema.org", "Organic Traffic"],
    featured: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Marcus Vance",
    role: "Founder & CEO",
    company: "OmniFlow AI",
    avatar: "MV",
    content: "Alok transformed our complex AI product into an intuitive, visually stunning web experience. Our conversion rate shot up by 44% within the first month. His attention to micro-interactions and performance is unmatched.",
    rating: 5,
    projectType: "SaaS Landing & Platform",
    result: "+44.2% Conversion Lift"
  },
  {
    id: "t2",
    name: "Elena Rostova",
    role: "Managing Partner",
    company: "Apex Capital",
    avatar: "ER",
    content: "Working with Alok was effortless. He delivered a bank-grade, ultra-clean web platform for our private wealth firm in just 3 weeks. Our institutional clients frequently compliment the speed and elegance of the site.",
    rating: 5,
    projectType: "FinTech Business Website",
    result: "$65M Inbound AUM"
  },
  {
    id: "t3",
    name: "Liam O'Connor",
    role: "Creative Director",
    company: "Verve Studio",
    avatar: "LO",
    content: "As designers ourselves, our standards for frontend execution are brutally high. Alok built our interactive portfolio with 100/100 Lighthouse scores and smooth 60fps animations. A true craftsman.",
    rating: 5,
    projectType: "Agency Portfolio",
    result: "Awwwards Site of the Day"
  },
  {
    id: "t4",
    name: "Sophia Chen",
    role: "VP of Operations",
    company: "EstateNexus",
    avatar: "SC",
    content: "Our property listings load instantly and the interactive tour scheduling system doubled our high-value private viewings. Alok is our go-to partner for all digital web builds.",
    rating: 5,
    projectType: "Real Estate Portal",
    result: "+220% Viewing Inquiries"
  }
];

export const FAQS = [
  {
    question: "What is your typical project timeline?",
    answer: "A focused high-converting landing page takes roughly 7-10 days. A comprehensive multi-page business website or web application typically takes 2-4 weeks depending on scope, custom interactions, and integrations."
  },
  {
    question: "What tech stack do you use to build websites?",
    answer: "I specialize in modern, high-performance technologies: React 19, Next.js, TypeScript, Tailwind CSS, Vite, Framer Motion, and Node.js. For content management, I integrate headless CMS platforms like Sanity, Strapi, or Markdown."
  },
  {
    question: "Do you guarantee 95-100 Google Lighthouse scores?",
    answer: "Yes! Every website I build is optimized from the first line of code for sub-second load times, zero layout shifts (CLS), responsive asset compression, and clean semantic markup."
  },
  {
    question: "How does the project process and payment work?",
    answer: "Projects follow a clear milestone structure: 50% upfront to initiate discovery and design, and 50% upon final QA approval before production launch and source code handover."
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer: "Every custom build includes 30 days of complimentary post-launch support, bug fixing, and analytics monitoring. Ongoing monthly maintenance and feature expansion retainers are also available."
  },
  {
    question: "Can you redesign or speed up an existing website?",
    answer: "Absolutely. I regularly audit slow or outdated websites, preserve existing SEO rankings with seamless 301 redirects, and modernize the design and frontend code for dramatic performance gains."
  }
];
