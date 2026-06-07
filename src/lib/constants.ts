export const SITE = {
  name: "Khushbu",
  title: "Khushbu | AI, Automation & Performance Marketing",
  description:
    "Helping businesses grow with AI, automation, and performance marketing. Website development, landing pages, Google Ads, Meta Ads, and lead generation.",
  email: "khushbuy785@gmail.com",
  whatsapp: "917303185163",
  linkedin: "https://www.linkedin.com/in/khushbu-yadav-065857232/",
  calendly: "https://calendly.com/khushbu/consultation",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { value: 15, suffix: "+", label: "Projects Delivered" },
  { value: 1, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Campaigns Managed" },
  { value: 100, suffix: "%", label: "Client Focus" },
] as const;

export const SERVICES = [
  {
    icon: "Globe",
    title: "Website Development",
    description:
      "Fast, responsive, conversion-focused websites built to represent your brand and drive results.",
  },
  {
    icon: "Layout",
    title: "Landing Page Design",
    description:
      "High-converting landing pages crafted to capture leads and turn visitors into paying customers.",
  },
  {
    icon: "Search",
    title: "Google Ads Management",
    description:
      "Targeted search and display campaigns that put your business in front of ready-to-buy customers.",
  },
  {
    icon: "Share2",
    title: "Meta Ads Management",
    description:
      "Facebook and Instagram ad campaigns optimized for reach, engagement, and measurable ROI.",
  },
  {
    icon: "Linkedin",
    title: "LinkedIn Ads",
    description:
      "B2B lead generation and brand awareness campaigns on the world's largest professional network.",
  },
  {
    icon: "Bot",
    title: "AI Automation Solutions",
    description:
      "Smart workflows and AI-powered tools that save time, reduce manual work, and scale operations.",
  },
  {
    icon: "Target",
    title: "Lead Generation Systems",
    description:
      "End-to-end funnels and systems designed to consistently attract and convert qualified leads.",
  },
  {
    icon: "Users",
    title: "Influencer Marketing",
    description:
      "Strategic influencer partnerships and campaign management to amplify your brand reach.",
  },
  {
    icon: "TrendingUp",
    title: "Client Acquisition Consulting",
    description:
      "Growth strategies and consulting to help you acquire, retain, and delight more clients.",
  },
] as const;

export const SKILLS = {
  technical: [
    "Website Development",
    "Landing Pages",
    "WordPress",
    "HTML/CSS Basics",
    "AI Tools",
    "Automation Tools",
    "CRM Management",
  ],
  marketing: [
    "Google Ads",
    "Meta Ads",
    "LinkedIn Ads",
    "Lead Generation",
    "Sales Funnels",
    "Marketing Strategy",
  ],
  business: [
    "Client Relationship Management",
    "Client Communication",
    "Negotiation",
    "Project Coordination",
    "Business Development",
  ],
} as const;

export const PORTFOLIO = [
  {
    title: "Lead Generation Campaign",
    category: "Digital Marketing",
    description: "Multi-channel lead gen system delivering 3x qualified leads for a B2B startup.",
    gradient: "from-violet-600 to-indigo-600",
  },
  {
    title: "Restaurant Marketing Project",
    category: "Local Business",
    description: "Geo-targeted Meta Ads campaign that increased foot traffic by 40% in 60 days.",
    gradient: "from-orange-500 to-rose-500",
  },
  {
    title: "Fashion Brand Marketing",
    category: "Influencer Marketing",
    description: "Influencer-led campaign reaching 500K+ audience with 8% engagement rate.",
    gradient: "from-pink-500 to-purple-600",
  },
  {
    title: "Car Detailing Marketing Campaign",
    category: "Service Business",
    description: "Google Ads + landing page combo generating 25+ booking requests per month.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "Landing Page Development",
    category: "Web Development",
    description: "Conversion-optimized landing page with 12% signup rate for a SaaS product.",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Website Development Project",
    category: "Web Development",
    description: "Full responsive website with CMS integration for a growing consultancy firm.",
    gradient: "from-amber-500 to-orange-600",
  },
] as const;

export const WHY_WORK = [
  {
    icon: "Cpu",
    title: "Engineering + Marketing Combination",
    description:
      "My mechanical engineering background brings analytical precision to every marketing decision.",
  },
  {
    icon: "BarChart3",
    title: "Business-Focused Approach",
    description:
      "Every strategy is tied to real business outcomes — revenue, leads, and growth.",
  },
  {
    icon: "MessageCircle",
    title: "Strong Client Communication",
    description:
      "Clear, proactive communication keeps you informed and confident at every step.",
  },
  {
    icon: "LineChart",
    title: "Data-Driven Decision Making",
    description:
      "Campaigns are optimized using real metrics, not guesswork.",
  },
  {
    icon: "Sparkles",
    title: "AI-Powered Solutions",
    description:
      "Leveraging the latest AI tools to automate workflows and maximize efficiency.",
  },
  {
    icon: "Rocket",
    title: "Result-Oriented Execution",
    description:
      "Focused on delivering measurable results within agreed timelines.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Founder, Bloom Fashion",
    content:
      "Khushbu transformed our online presence. Our Meta Ads campaigns now consistently bring in new customers every week. Highly recommend!",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    role: "Owner, Spice Garden Restaurant",
    content:
      "We saw a 40% increase in reservations within two months. Khushbu understood our local market and delivered results fast.",
    rating: 5,
  },
  {
    name: "Ananya Patel",
    role: "Coach & Consultant",
    content:
      "The landing page and lead gen funnel Khushbu built for me converts at 12%. My client pipeline has never been stronger.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Director, AutoShine Detailing",
    content:
      "Professional, responsive, and results-driven. Our Google Ads now generate 25+ bookings monthly on autopilot.",
    rating: 5,
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery Call",
    description:
      "We start with a free consultation to understand your business, goals, challenges, and target audience.",
  },
  {
    step: "02",
    title: "Strategy Planning",
    description:
      "I craft a tailored growth strategy with clear KPIs, timelines, and a roadmap for success.",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "Campaigns go live, websites get built, and automations are deployed — all with your approval at every stage.",
  },
  {
    step: "04",
    title: "Optimization",
    description:
      "Continuous monitoring, A/B testing, and data analysis to improve performance and maximize ROI.",
  },
  {
    step: "05",
    title: "Growth",
    description:
      "Scale what works, expand into new channels, and build systems for sustainable long-term growth.",
  },
] as const;

export const FAQS = [
  {
    question: "What types of businesses do you work with?",
    answer:
      "I work with local businesses, startups, fashion brands, restaurants, car detailing shops, real estate professionals, coaches, consultants, and service-based businesses of all sizes.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Landing pages take 1–2 weeks, full websites 2–4 weeks, and marketing campaigns can launch within 1 week. Timelines depend on scope and complexity.",
  },
  {
    question: "Do you offer ongoing support and management?",
    answer:
      "Yes! I offer monthly retainer packages for ad management, website maintenance, and ongoing optimization to keep your business growing.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "Pricing varies by project scope. I offer project-based pricing for one-time work and monthly retainers for ongoing services. Book a free consultation for a custom quote.",
  },
  {
    question: "Can you help with AI automation for my business?",
    answer:
      "Absolutely. I implement AI-powered workflows using tools like chatbots, automated email sequences, CRM integrations, and custom automation pipelines.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free discovery call via the contact form or Calendly. We'll discuss your goals and I'll propose a tailored plan to grow your business.",
  },
] as const;

export const BLOG_POSTS = [
  {
    title: "5 AI Tools Every Small Business Should Use in 2025",
    excerpt: "Discover how AI automation can save hours and boost productivity for local businesses.",
    date: "Coming Soon",
    category: "AI & Automation",
  },
  {
    title: "How to Create High-Converting Landing Pages",
    excerpt: "A step-by-step guide to landing pages that turn visitors into leads and customers.",
    date: "Coming Soon",
    category: "Web Development",
  },
  {
    title: "Meta Ads vs Google Ads: Which Is Right for Your Business?",
    excerpt: "Compare both platforms and learn which ad strategy fits your business goals best.",
    date: "Coming Soon",
    category: "Digital Marketing",
  },
] as const;

export const TARGET_CLIENTS = [
  "Local Businesses",
  "Startups",
  "Fashion Brands",
  "Restaurants & Cafes",
  "Car Detailing",
  "Real Estate",
  "Coaches & Consultants",
  "Service Businesses",
] as const;
