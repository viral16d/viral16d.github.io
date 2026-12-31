"use client"

import { useEffect, useState } from "react"

// next
import Link from "next/link"

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About me", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact me", href: "#contact" },
] as const

const STATS = [
  { value: "10+", label: "Years Experience" },
  { value: "11+", label: "Shipped Templates" },
  { value: "170+", label: "Conceptual Pages" },
] as const

type ServiceId =
  | "frontend"
  | "tailwind-bootstrap"
  | "webflow-framer"
  | "ui-architecture"
  | "performance-seo"
  | "fullstack-workflow"

const SERVICES: {
  id: ServiceId
  title: string
  tag: string
  description: string
}[] = [
  {
    id: "frontend",
    title: "Front-End Development",
    tag: "Core Web",
    description:
      "HTML5, CSS3, SCSS/SASS, JavaScript (Vanilla JS), jQuery, and Motion.js for responsive, high-performing interfaces.",
  },
  {
    id: "tailwind-bootstrap",
    title: "Tailwind & Bootstrap",
    tag: "UI Frameworks",
    description:
      "Premium admin templates, dashboards, and SaaS landing pages built cleanly with Tailwind CSS and Bootstrap.",
  },
  {
    id: "webflow-framer",
    title: "Webflow & Framer",
    tag: "No-Code & Motion",
    description:
      "Pixel-perfect, responsive, and visually engaging websites crafted in Webflow and Framer for startups and fintech.",
  },
  {
    id: "ui-architecture",
    title: "Reusable UI Systems",
    tag: "Design Systems",
    description:
      "Scalable component-based architecture, theming systems, and template structures used globally by developers.",
  },
  {
    id: "performance-seo",
    title: "Performance & SEO",
    tag: "Optimization",
    description:
      "Cross-browser compatibility, website optimization, On-Page SEO, and Google Analytics integration.",
  },
  {
    id: "fullstack-workflow",
    title: "Back-End & Agile",
    tag: "Engineering",
    description:
      "Strong foundation in Core PHP, CodeIgniter, SQL/PL-SQL, .NET, Git/GitHub, and Agile Azure workflows.",
  },
]

const SKILLS = [
  {
    name: "HTML5 / CSS3 / SASS",
    short: "HTML",
    percent: 100,
  },
  {
    name: "Tailwind & Bootstrap",
    short: "CSS",
    percent: 100,
  },
  {
    name: "JavaScript / jQuery",
    short: "JS",
    percent: 95,
  },
  {
    name: "Webflow & Framer",
    short: "WF",
    percent: 90,
  },
  {
    name: "React MUI / PHP",
    short: "UI",
    percent: 85,
  },
] as const

const PORTFOLIO_FILTERS = [
  "All",
  "Tailwind & Bootstrap",
  "React MUI",
  "Webflow & Framer",
] as const

type PortfolioFilter = (typeof PORTFOLIO_FILTERS)[number]

type PortfolioItem = {
  id: string
  name: string
  category: Exclude<PortfolioFilter, "All">
  description: string
  image: string
  tags: string[]
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "able-pro",
    name: "Able Pro Admin Template",
    category: "Tailwind & Bootstrap",
    description:
      "Enterprise-grade admin dashboard built using Bootstrap / Tailwind CSS for analytics-heavy SaaS solutions.",
    image: "/portfolio/project-1.png",
    tags: ["Tailwind CSS", "Bootstrap 5", "Dashboard"],
  },
  {
    id: "saasable-tailwind",
    name: "SaasAble Tailwind UI Kit",
    category: "Tailwind & Bootstrap",
    description:
      "Modern, clean, developer-friendly Tailwind HTML SaaS Landing Pages UI Kit.",
    image: "/portfolio/project-2.png",
    tags: ["Tailwind CSS", "SaaS", "Landing Pages"],
  },
  {
    id: "dashboardkit",
    name: "DashboardKit Bootstrap",
    category: "Tailwind & Bootstrap",
    description:
      "Bootstrap 5 based Admin Template featuring 170+ ready-to-use conceptual pages.",
    image: "/portfolio/project-3.png",
    tags: ["Bootstrap 5", "170+ Pages", "Admin"],
  },
  {
    id: "datta-able",
    name: "Datta Able Admin",
    category: "Tailwind & Bootstrap",
    description:
      "Multi-framework admin template powering dashboards with extensive UI elements and widgets.",
    image: "/portfolio/project-2.png",
    tags: ["Multi-Framework", "Widgets", "UI Kit"],
  },
  {
    id: "gradient-able",
    name: "Gradient Able Admin",
    category: "Tailwind & Bootstrap",
    description:
      "Admin template combining soft colors, refined typography, and spacious cards.",
    image: "/portfolio/project-1.png",
    tags: ["Bootstrap", "Typography", "Analytics"],
  },
  {
    id: "light-able",
    name: "Light Able Dashboard",
    category: "Tailwind & Bootstrap",
    description:
      "Dynamic, customizable Bootstrap Admin Dashboard for eCommerce, CRM, and SaaS interfaces.",
    image: "/portfolio/project-3.png",
    tags: ["eCommerce", "CRM", "Bootstrap 5"],
  },
  {
    id: "finora-webflow",
    name: "Finora Webflow Template",
    category: "Webflow & Framer",
    description:
      "Modern fintech Webflow template crafted for finance businesses and consultants.",
    image: "/portfolio/project-1.png",
    tags: ["Webflow", "Fintech", "Responsive"],
  },
  {
    id: "vaylo-framer",
    name: "Vaylo Framer Template",
    category: "Webflow & Framer",
    description:
      "Modern SaaS template designed for productivity tools, startups, and teams.",
    image: "/portfolio/project-3.png",
    tags: ["Framer", "SaaS", "Motion"],
  },
  {
    id: "mantis-react",
    name: "Mantis React Dashboard",
    category: "React MUI",
    description:
      "Responsive React Admin Dashboard built with Material UI, ready-to-use pages, and customizable layouts.",
    image: "/portfolio/project-2.png",
    tags: ["React", "Material UI", "Layouts"],
  },
  {
    id: "berry-react",
    name: "Berry React Dashboard",
    category: "React MUI",
    description:
      "Modern React Admin Dashboard built with Material UI featuring 100+ pages and pre-built apps.",
    image: "/portfolio/project-1.png",
    tags: ["React", "MUI", "100+ Pages"],
  },
  {
    id: "saasable-react",
    name: "SaasAble UI Kit + Landings",
    category: "React MUI",
    description:
      "Versatile React UI Kit and Dashboard template built with Material UI offering 208+ reusable components.",
    image: "/portfolio/project-2.png",
    tags: ["React MUI", "208+ Components", "UI Kit"],
  },
]

function ServiceIcon({ id }: { id: ServiceId }) {
  const common = "size-7 text-orange-500"
  switch (id) {
    case "frontend":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={common} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
        </svg>
      )
    case "tailwind-bootstrap":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={common} aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="5" rx="1.5" />
          <rect x="13" y="10" width="8" height="11" rx="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" />
        </svg>
      )
    case "webflow-framer":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={common} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 4 9l8 6 8-6-8-6ZM4 15l8 6 8-6" />
        </svg>
      )
    case "ui-architecture":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={common} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5" />
        </svg>
      )
    case "performance-seo":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={common} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      )
    case "fullstack-workflow":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={common} aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      )
  }
}

function SkillRing({ percent, label }: { percent: number; label: string }) {
  const size = 126
  const strokeWidth = 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (percent / 100) * circumference

  return (
    <div className="relative flex size-[126px] items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`skill-grad-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#skill-grad-${label})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-2xl font-extrabold text-transparent">
          {percent}%
        </span>
        <span className="text-[11px] font-bold tracking-widest text-neutral-400 uppercase">
          {label}
        </span>
      </div>
    </div>
  )
}

function SocialIcons() {
  return (
    <div className="flex items-center gap-4">
      <a
        href="https://www.linkedin.com/in/viral-dhimmar"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/50 hover:bg-orange-500/10"
      >
        <img
          src="/portfolio/social-linkedin.svg"
          alt=""
          className="size-5 object-contain"
        />
      </a>
      <a
        href="mailto:viraldhimmar161294@gmail.com"
        aria-label="Email"
        className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/50 hover:bg-orange-500/10"
      >
        <img
          src="/portfolio/mail-icon.svg"
          alt=""
          className="size-4 object-contain"
        />
      </a>
      <a
        href="#portfolio"
        aria-label="Dribbble"
        className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/50 hover:bg-orange-500/10"
      >
        <img
          src="/portfolio/social-dribbble.svg"
          alt=""
          className="size-4 object-contain"
        />
      </a>
      <a
        href="#portfolio"
        aria-label="Behance"
        className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/50 hover:bg-orange-500/10"
      >
        <img
          src="/portfolio/social-behance.svg"
          alt=""
          className="size-5 object-contain"
        />
      </a>
    </div>
  )
}

export default function PortfolioPage() {
  const [activeNav, setActiveNav] = useState("#home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("All")
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  )
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const filteredProjects =
    activeFilter === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter)

  return (
    <div className="min-h-screen overflow-x-clip bg-neutral-950 font-sans text-neutral-100 antialiased">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 sm:px-10 lg:px-20">
          <Link
            href="#home"
            onClick={() => setActiveNav("#home")}
            className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-3xl font-extrabold tracking-wider text-transparent"
          >
            VIRAL.
          </Link>

          <nav
            aria-label="Portfolio navigation"
            className="hidden items-center gap-10 lg:flex xl:gap-12"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveNav(item.href)}
                  className={`relative py-1 text-base tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "font-bold text-orange-500"
                      : "font-medium text-neutral-400 hover:text-neutral-100"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute right-0 -bottom-1 left-0 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600" />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => setActiveNav("#contact")}
              className="hidden rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-2.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange-500/35 sm:inline-flex"
            >
              Hire Me
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex size-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 text-neutral-200 transition-all duration-300 hover:bg-white/10 lg:hidden"
            >
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile portfolio navigation"
            className="flex flex-col gap-2 border-t border-white/10 bg-neutral-950 px-6 py-4 lg:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveNav(item.href)
                  setMobileMenuOpen(false)
                }}
                className={`rounded-lg px-3 py-2 text-base font-medium transition-colors duration-200 ${
                  activeNav === item.href
                    ? "bg-orange-500/10 font-bold text-orange-500"
                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => {
                setActiveNav("#contact")
                setMobileMenuOpen(false)
              }}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-base font-bold text-white sm:hidden"
            >
              Hire Me
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="relative mx-auto max-w-[1440px] scroll-mt-24 px-6 pt-12 pb-20 sm:px-10 lg:px-20 lg:pt-16 lg:pb-28"
        >
          <img
            src="/portfolio/hero-glow.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-12 left-0 -z-0 max-w-[600px] opacity-80"
          />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            <div className="flex flex-col items-start gap-10 lg:gap-12">
              <div className="flex flex-col items-start gap-5">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-orange-500/25 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-orange-400 uppercase">
                  <span className="size-2 animate-pulse rounded-full bg-orange-500" />
                  Available for Freelance &amp; UI Architecture
                </div>

                <div className="flex flex-col gap-1.5 pt-1">
                  <p className="text-lg font-semibold tracking-wide text-neutral-400 sm:text-xl">
                    Hi, I am
                  </p>
                  <p className="text-2xl font-bold tracking-wide text-neutral-200 sm:text-[28px]">
                    ViralKumar M. Dhimmar
                  </p>
                </div>

                <h1 className="bg-gradient-to-r from-amber-700 via-orange-500 to-orange-600 bg-clip-text text-5xl leading-[1.1] font-black tracking-tight text-transparent sm:text-6xl xl:text-[68px]">
                  Web Developer
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                  Web Designer at CodedThemes with 10 years of experience
                  crafting responsive admin dashboards, SaaS UI kits, Tailwind
                  themes, and Webflow/Framer websites.
                </p>

                <div className="pt-1">
                  <SocialIcons />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3 sm:gap-5">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-9 py-3.5 text-base font-bold tracking-wide text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange-500/35 sm:text-lg"
                  >
                    Hire Me
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/[0.03] px-9 py-3.5 text-base font-bold tracking-wide text-neutral-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/60 hover:bg-white/[0.07] hover:text-white sm:text-lg"
                  >
                    View Resume
                  </a>
                </div>
              </div>

              <div className="grid w-full max-w-[560px] grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
                {STATS.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col gap-1.5 ${
                      index > 0 ? "pl-4 sm:pl-6" : ""
                    } ${index < STATS.length - 1 ? "pr-4 sm:pr-6" : ""}`}
                  >
                    <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
                      {stat.value}
                    </span>
                    <span className="text-xs font-semibold text-neutral-300 sm:text-sm">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[580px] items-end justify-center">
              <div className="pointer-events-none absolute inset-10 rounded-full bg-orange-500/10 blur-3xl" />
              <img
                src="/portfolio/hero-ellipse.svg"
                alt=""
                aria-hidden="true"
                className="relative w-full max-w-[580px]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-[84%] max-w-[500px] overflow-hidden rounded-[244px] mix-blend-luminosity">
                <img
                  src="/portfolio/man-portrait.png"
                  alt="ViralKumar M. Dhimmar portrait"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="absolute bottom-6 left-2 hidden rounded-2xl border border-white/10 bg-neutral-950/90 px-4 py-3 shadow-2xl backdrop-blur-md sm:flex sm:items-center sm:gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-orange-500/15 text-sm font-extrabold text-orange-500">
                  10+
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-neutral-100">
                    CodedThemes
                  </span>
                  <span className="text-[11px] text-neutral-400">
                    Web Designer · Surat
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-20"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
            <span className="text-xs font-bold tracking-widest text-orange-500 uppercase">
              What I Do
            </span>
            <h2 className="text-3xl font-bold tracking-wide text-neutral-50 sm:text-4xl">
              Services
            </h2>
            <p className="text-base leading-relaxed font-medium text-neutral-400 sm:text-lg">
              Transforming complex business requirements and design concepts
              into responsive, high-performing websites
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group relative flex flex-col items-start gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/40 hover:bg-white/[0.06]"
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 transition-colors duration-300 group-hover:border-orange-500/40 group-hover:bg-orange-500/15">
                    <ServiceIcon id={service.id} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-neutral-400">
                    {service.tag}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-xl font-bold tracking-wide text-orange-500 sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed font-medium text-neutral-400 sm:text-base">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About Me & Skills Section */}
        <section
          id="about"
          className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-20"
        >
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
            <span className="text-xs font-bold tracking-widest text-orange-500 uppercase">
              Background
            </span>
            <h2 className="text-3xl font-bold tracking-wide text-neutral-50 sm:text-4xl">
              About Me
            </h2>
            <p className="text-base leading-relaxed font-medium text-neutral-400 sm:text-lg">
              Web Designer at CodedThemes (Surat, India · Dec 2016 – Present)
            </p>
          </div>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
            <div className="relative mx-auto flex w-full max-w-[520px] items-end justify-center pt-12">
              <div className="h-[440px] w-[92%] rounded-t-full rounded-b-2xl border border-white/10 bg-white/[0.04] sm:h-[580px]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-full overflow-hidden mix-blend-luminosity">
                <img
                  src="/portfolio/man-portrait.png"
                  alt="ViralKumar M. Dhimmar"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col items-start gap-7">
              <p className="text-base leading-[1.85] font-medium text-neutral-400 sm:text-lg">
                Creative and results-driven Web Developer with 10 years of
                professional experience in website design and development. At
                CodedThemes, I develop and maintain premium admin templates,
                dashboards, and SaaS UI products using Bootstrap and Tailwind
                CSS—managing the complete front-end lifecycle from requirement
                analysis and design to optimization, deployment, and reusable
                component ecosystems used globally by developers.
              </p>

              <div className="w-full rounded-2xl border border-orange-500/25 bg-orange-500/[0.06] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wider text-orange-500 uppercase">
                    Experience · Dec 2016 – Present
                  </span>
                  <span className="rounded-full bg-orange-500/15 px-2.5 py-0.5 text-xs font-semibold text-orange-400">
                    10 Years
                  </span>
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-neutral-100">
                  Web Designer — CodedThemes
                </h3>
                <p className="mt-1 text-sm text-neutral-400">
                  Surat, India · Admin Templates, SaaS UI Kits &amp; Design Systems
                </p>
              </div>

              <div className="grid w-full gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-white/20">
                  <span className="text-xs font-bold tracking-wider text-orange-500 uppercase">
                    Education · 2015 – 2016
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-neutral-100 sm:text-lg">
                    Master of Computer Application (MCA)
                  </h3>
                  <p className="mt-1 text-sm text-neutral-400">
                    Uka Tarsadia University, Bardoli
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-white/20">
                  <span className="text-xs font-bold tracking-wider text-orange-500 uppercase">
                    Education · 2012 – 2015
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-neutral-100 sm:text-lg">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="mt-1 text-sm text-neutral-400">
                    Veer Narmad South Gujarat University, Surat
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3.5 text-base font-bold tracking-wide text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange-500/35 sm:text-lg"
              >
                <img
                  src="/portfolio/download-icon.svg"
                  alt=""
                  aria-hidden="true"
                  className="size-5 object-contain"
                />
                Get In Touch
              </a>
            </div>
          </div>

          {/* Skills Row */}
          <div className="mt-20 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:bg-white/[0.06]"
              >
                <SkillRing percent={skill.percent} label={skill.short} />
                <span className="text-sm font-bold text-neutral-300 sm:text-base">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Portfolio Grid Section */}
        <section
          id="portfolio"
          className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-20"
        >
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <span className="text-xs font-bold tracking-widest text-orange-500 uppercase">
                Selected Work
              </span>
              <h2 className="text-3xl font-bold tracking-wide text-neutral-50 sm:text-4xl">
                Portfolio
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter portfolio projects"
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            >
              {PORTFOLIO_FILTERS.map((filter) => {
                const isActive = activeFilter === filter
                const count =
                  filter === "All"
                    ? PORTFOLIO_ITEMS.length
                    : PORTFOLIO_ITEMS.filter((i) => i.category === filter)
                        .length

                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold tracking-wide transition-all duration-300 sm:px-7 sm:text-base ${
                      isActive
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/20"
                        : "border border-white/10 bg-white/[0.04] text-neutral-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{filter}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-xs ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white/10 text-neutral-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            key={activeFilter}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/40 hover:bg-white/[0.06]"
              >
                <div className="relative aspect-[1.3] overflow-hidden bg-neutral-900">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent" />
                  <span className="absolute top-3.5 right-3.5 rounded-lg border border-white/10 bg-neutral-950/80 px-2.5 py-1 text-xs font-semibold text-orange-400 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-neutral-100 transition-colors duration-200 group-hover:text-orange-400">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-neutral-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-orange-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Preview →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-20 sm:px-10"
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-xs font-bold tracking-widest text-orange-500 uppercase">
              Let&apos;s Collaborate
            </span>
            <h2 className="text-3xl font-bold tracking-wide text-neutral-50 sm:text-4xl">
              Contact me
            </h2>
            <p className="text-base leading-relaxed font-medium text-neutral-400 sm:text-lg">
              Navsari, India · Available for front-end architecture, SaaS UI
              kits, and custom web builds
            </p>
          </div>

          <div className="mt-12 grid gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold text-neutral-100">
                  Direct Contact
                </h3>
                <p className="text-sm leading-relaxed text-neutral-400">
                  Have an admin dashboard, SaaS landing page, or Webflow/Framer
                  build in mind? Reach out directly or send a brief.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <a
                  href="mailto:viraldhimmar161294@gmail.com"
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm font-semibold text-neutral-300 transition-colors duration-200 hover:border-orange-500/40 hover:text-white"
                >
                  <img
                    src="/portfolio/mail-icon.svg"
                    alt=""
                    aria-hidden="true"
                    className="size-5 shrink-0 object-contain"
                  />
                  <span className="truncate">viraldhimmar161294@gmail.com</span>
                </a>

                <a
                  href="tel:+919913372802"
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm font-semibold text-neutral-300 transition-colors duration-200 hover:border-orange-500/40 hover:text-white"
                >
                  <img
                    src="/portfolio/phone-icon.svg"
                    alt=""
                    aria-hidden="true"
                    className="size-5 shrink-0 object-contain"
                  />
                  <span>(+91) 9913372802</span>
                </a>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-5">
                <span className="text-xs font-bold tracking-wider text-neutral-400 uppercase">
                  Connect
                </span>
                <SocialIcons />
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
                e.currentTarget.reset()
              }}
              className="flex flex-col gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Name"
                  className="h-[52px] rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-neutral-200 placeholder:text-neutral-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none sm:text-base"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email"
                  className="h-[52px] rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-neutral-200 placeholder:text-neutral-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none sm:text-base"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  className="h-[52px] rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-neutral-200 placeholder:text-neutral-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none sm:text-base"
                />
                <div className="relative">
                  <select
                    name="service"
                    defaultValue=""
                    className="h-[52px] w-full appearance-none rounded-xl border border-white/10 bg-white/[0.04] px-5 pr-11 text-sm font-medium text-neutral-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none sm:text-base"
                  >
                    <option value="" disabled className="bg-neutral-900">
                      Service of Interest
                    </option>
                    <option
                      value="frontend"
                      className="bg-neutral-900 text-white"
                    >
                      Front-End Development
                    </option>
                    <option
                      value="tailwind"
                      className="bg-neutral-900 text-white"
                    >
                      Tailwind &amp; Bootstrap UI
                    </option>
                    <option
                      value="webflow"
                      className="bg-neutral-900 text-white"
                    >
                      Webflow &amp; Framer Website
                    </option>
                    <option value="react" className="bg-neutral-900 text-white">
                      React MUI Dashboard
                    </option>
                  </select>
                  <img
                    src="/portfolio/arrow-down.svg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 object-contain"
                  />
                </div>
              </div>

              <input
                type="text"
                name="timeline"
                placeholder="Timeline (e.g. 2–4 weeks)"
                className="h-[52px] rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-neutral-200 placeholder:text-neutral-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none sm:text-base"
              />

              <textarea
                name="details"
                rows={4}
                placeholder="Project Details..."
                className="min-h-[140px] rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-neutral-200 placeholder:text-neutral-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none sm:text-base"
              />

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                {submitted ? (
                  <p
                    role="status"
                    className="rounded-lg border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-400"
                  >
                    Thank you! Your message has been received.
                  </p>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-10 py-3.5 text-base font-bold tracking-wide text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange-500/35"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Project Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-neutral-900 shadow-2xl"
          >
            <div className="relative aspect-[16/10] bg-neutral-950">
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="size-full object-cover"
              />
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-neutral-950/80 text-neutral-200 backdrop-blur-md transition-colors hover:bg-orange-500 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="flex flex-col gap-4 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3
                  id="modal-project-title"
                  className="text-2xl font-bold text-neutral-100"
                >
                  {selectedProject.name}
                </h3>
                <span className="rounded-lg bg-orange-500/15 px-3 py-1 text-xs font-bold text-orange-400">
                  {selectedProject.category}
                </span>
              </div>
              <p className="text-base leading-relaxed text-neutral-400">
                {selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10 bg-white/[0.03] px-6 pt-12 pb-8 sm:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10">
          <Link
            href="#home"
            onClick={() => setActiveNav("#home")}
            className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-3xl font-extrabold tracking-wider text-transparent"
          >
            VIRAL.
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-8 text-base font-medium text-neutral-400 sm:gap-12"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveNav(item.href)}
                className="transition-colors duration-200 hover:text-orange-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <SocialIcons />

          <div className="w-full max-w-2xl border-t border-white/10 pt-6 text-center">
            <p className="text-sm font-medium text-neutral-500">
              © {new Date().getFullYear()} ViralKumar M. Dhimmar · Navsari, India
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
