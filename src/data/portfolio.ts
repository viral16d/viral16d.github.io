export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Capabilities", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Experience", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const

export const STATS = [
  { value: "10+", label: "Years at CodedThemes" },
  { value: "11+", label: "Flagship UI Products" },
  { value: "170+", label: "Conceptual Pages" },
] as const

export type ServiceId =
  | "frontend"
  | "tailwind-bootstrap"
  | "webflow-framer"
  | "ui-architecture"
  | "performance-seo"
  | "fullstack-workflow"

export type ServiceItem = {
  id: ServiceId
  index: string
  title: string
  tag: string
  description: string
  deliverables: string[]
  featured?: boolean
}

export const SERVICES: ServiceItem[] = [
  {
    id: "tailwind-bootstrap",
    index: "01",
    title: "Tailwind & Bootstrap Systems",
    tag: "UI Frameworks",
    description:
      "Production-ready admin dashboards, multi-theme layouts, and SaaS landing systems engineered for clarity, speed, and developer ergonomics.",
    deliverables: ["Tailwind CSS", "Bootstrap 5", "Admin Dashboards", "SaaS UI Kits"],
    featured: true,
  },
  {
    id: "ui-architecture",
    index: "02",
    title: "Reusable UI Architecture",
    tag: "Design Systems",
    description:
      "Scalable component libraries, token-driven theming, and modular template structures trusted globally by thousands of developers.",
    deliverables: ["Component Libraries", "Design Tokens", "React MUI", "Documentation"],
    featured: true,
  },
  {
    id: "frontend",
    index: "03",
    title: "Front-End Engineering",
    tag: "Core Web",
    description:
      "Clean semantic HTML5, modern CSS3/SASS, Vanilla JS, jQuery, and Motion.js for responsive, accessible interfaces.",
    deliverables: ["HTML5 & CSS3", "SCSS / SASS", "JavaScript", "Motion.js"],
  },
  {
    id: "webflow-framer",
    index: "04",
    title: "Webflow & Framer Builds",
    tag: "No-Code & Motion",
    description:
      "Pixel-perfect marketing sites, fintech showcases, and interactive SaaS launches with fluid micro-interactions.",
    deliverables: ["Webflow CMS", "Framer Motion", "Responsive", "Fintech & SaaS"],
  },
  {
    id: "performance-seo",
    index: "05",
    title: "Performance & On-Page SEO",
    tag: "Optimization",
    description:
      "Cross-browser compatibility, Core Web Vitals tuning, semantic markup, On-Page SEO, and Analytics setup.",
    deliverables: ["Core Web Vitals", "On-Page SEO", "Cross-Browser", "Analytics"],
  },
  {
    id: "fullstack-workflow",
    index: "06",
    title: "Back-End & Agile Delivery",
    tag: "Engineering",
    description:
      "Solid grounding in Core PHP, CodeIgniter, SQL/PL-SQL, .NET, Git/GitHub workflows, and Azure Agile delivery.",
    deliverables: ["Core PHP", "CodeIgniter", "SQL / PL-SQL", "Git & Azure"],
  },
]

export const STACK_GROUPS = [
  {
    category: "Core Front-End",
    items: ["HTML5", "CSS3", "SCSS / SASS", "JavaScript (ES6+)", "jQuery", "Motion.js"],
  },
  {
    category: "UI Frameworks & Libraries",
    items: ["Tailwind CSS", "Bootstrap 5", "React", "Material UI (MUI)"],
  },
  {
    category: "Visual & No-Code",
    items: ["Webflow", "Framer", "Figma-to-Code", "Responsive Systems"],
  },
  {
    category: "Back-End & Workflow",
    items: ["Core PHP", "CodeIgniter", "SQL / PL-SQL", ".NET", "Git & GitHub", "Azure Agile", "On-Page SEO"],
  },
] as const

export const PORTFOLIO_FILTERS = [
  "All",
  "Tailwind & Bootstrap",
  "React MUI",
  "Webflow & Framer",
] as const

export type PortfolioFilter = (typeof PORTFOLIO_FILTERS)[number]

export type PortfolioItem = {
  id: string
  name: string
  category: Exclude<PortfolioFilter, "All">
  description: string
  image: string
  tags: string[]
  highlights: string[]
  featured?: boolean
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "able-pro",
    name: "Able Pro Admin Template",
    category: "Tailwind & Bootstrap",
    description:
      "Enterprise-grade admin dashboard built using Bootstrap and Tailwind CSS for analytics-heavy SaaS solutions.",
    image: "/portfolio/project-1.png",
    tags: ["Tailwind CSS", "Bootstrap 5", "Enterprise Dashboard"],
    highlights: [
      "Multi-layout dashboard architecture with light/dark theming",
      "Analytics, CRM, eCommerce, and finance views out of the box",
      "Modular SCSS & Tailwind utility structure for rapid customization",
    ],
    featured: true,
  },
  {
    id: "saasable-tailwind",
    name: "SaasAble Tailwind UI Kit",
    category: "Tailwind & Bootstrap",
    description:
      "Modern, clean, developer-friendly Tailwind HTML SaaS Landing Pages UI Kit.",
    image: "/portfolio/project-2.png",
    tags: ["Tailwind CSS", "SaaS", "Landing Pages"],
    highlights: [
      "Conversion-focused SaaS hero, pricing, and feature sections",
      "Zero-bloat HTML & Tailwind utility architecture",
    ],
  },
  {
    id: "dashboardkit",
    name: "DashboardKit Bootstrap",
    category: "Tailwind & Bootstrap",
    description:
      "Bootstrap 5 based Admin Template featuring 170+ ready-to-use conceptual pages.",
    image: "/portfolio/project-3.png",
    tags: ["Bootstrap 5", "170+ Pages", "Admin"],
    highlights: [
      "170+ conceptual pages covering apps, charts, tables, and auth",
      "Consistent spacing, typography, and accessible form controls",
    ],
  },
  {
    id: "datta-able",
    name: "Datta Able Admin",
    category: "Tailwind & Bootstrap",
    description:
      "Multi-framework admin template powering dashboards with extensive UI elements and widgets.",
    image: "/portfolio/project-2.png",
    tags: ["Multi-Framework", "Widgets", "UI Kit"],
    highlights: [
      "Extensive widget library for operational and KPI dashboards",
      "Clean responsive grid adapting from mobile to ultrawide displays",
    ],
  },
  {
    id: "gradient-able",
    name: "Gradient Able Admin",
    category: "Tailwind & Bootstrap",
    description:
      "Admin template combining soft colors, refined typography, and spacious cards.",
    image: "/portfolio/project-1.png",
    tags: ["Bootstrap", "Typography", "Analytics"],
    highlights: [
      "Balanced visual hierarchy with soft gradient accents",
      "Pre-built data visualization cards and reporting tables",
    ],
  },
  {
    id: "light-able",
    name: "Light Able Dashboard",
    category: "Tailwind & Bootstrap",
    description:
      "Dynamic, customizable Bootstrap Admin Dashboard for eCommerce, CRM, and SaaS interfaces.",
    image: "/portfolio/project-3.png",
    tags: ["eCommerce", "CRM", "Bootstrap 5"],
    highlights: [
      "Tailored layouts for eCommerce inventory, orders, and CRM pipelines",
      "Lightweight footprint with clean CSS variable theming",
    ],
  },
  {
    id: "finora-webflow",
    name: "Finora Webflow Template",
    category: "Webflow & Framer",
    description:
      "Modern fintech Webflow template crafted for finance businesses and consultants.",
    image: "/portfolio/project-1.png",
    tags: ["Webflow", "Fintech", "Responsive"],
    highlights: [
      "Trust-building editorial layout for financial advisory and fintech",
      "CMS-ready case studies, blog, and team sections",
    ],
  },
  {
    id: "vaylo-framer",
    name: "Vaylo Framer Template",
    category: "Webflow & Framer",
    description:
      "Modern SaaS template designed for productivity tools, startups, and teams.",
    image: "/portfolio/project-3.png",
    tags: ["Framer", "SaaS", "Motion"],
    highlights: [
      "Fluid Framer motion transitions and interactive product previews",
      "Built for high-converting startup and productivity launches",
    ],
  },
  {
    id: "mantis-react",
    name: "Mantis React Dashboard",
    category: "React MUI",
    description:
      "Responsive React Admin Dashboard built with Material UI, ready-to-use pages, and customizable layouts.",
    image: "/portfolio/project-2.png",
    tags: ["React", "Material UI", "Layouts"],
    highlights: [
      "Ant-inspired enterprise aesthetic built on Material UI",
      "Configurable navigation, theme presets, and reusable hooks",
    ],
  },
  {
    id: "berry-react",
    name: "Berry React Dashboard",
    category: "React MUI",
    description:
      "Modern React Admin Dashboard built with Material UI featuring 100+ pages and pre-built apps.",
    image: "/portfolio/project-1.png",
    tags: ["React", "MUI", "100+ Pages"],
    highlights: [
      "100+ pages including chat, kanban, mail, and user profiles",
      "Strict component consistency powered by MUI theme overrides",
    ],
  },
  {
    id: "saasable-react",
    name: "SaasAble UI Kit + Landings",
    category: "React MUI",
    description:
      "Versatile React UI Kit and Dashboard template built with Material UI offering 208+ reusable components.",
    image: "/portfolio/project-2.png",
    tags: ["React MUI", "208+ Components", "UI Kit"],
    highlights: [
      "208+ composable React MUI blocks for SaaS marketing & app shells",
      "Unified design language bridging marketing pages and dashboards",
    ],
  },
]
