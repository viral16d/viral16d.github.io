"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import { ServiceIcon, SocialLinks } from "@/components/Icons"
import {
  NAV_ITEMS,
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  SERVICES,
  STACK_GROUPS,
  STATS,
  type PortfolioFilter,
  type PortfolioItem,
} from "@/data/portfolio"

const EMAIL_ADDRESS = "viraldhimmar161294@gmail.com"

export default function PortfolioPage() {
  const [activeNav, setActiveNav] = useState("#home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("All")
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  )
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""))
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`
    }
  }

  const filteredProjects =
    activeFilter === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter)

  const featuredProject =
    activeFilter === "All"
      ? filteredProjects.find((p) => p.featured) ?? null
      : null

  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F4F1EA] font-sans text-[#141413] antialiased">
      {/* Masthead Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#D6D0C4] bg-[#F4F1EA]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-4 sm:px-10">
          <Link
            href="#home"
            onClick={() => setActiveNav("#home")}
            className="flex items-baseline gap-3"
          >
            <span className="font-serif text-2xl tracking-tight text-[#141413] sm:text-[26px]">
              ViralKumar Dhimmar
            </span>
            <span className="hidden font-mono text-[11px] tracking-widest text-[#78716C] uppercase sm:inline">
              / Portfolio
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveNav(item.href)}
                  className={`relative py-1 font-mono text-xs tracking-wider uppercase transition-colors ${
                    isActive
                      ? "font-semibold text-[#D94E28]"
                      : "text-[#57534E] hover:text-[#141413]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute right-0 -bottom-1 left-0 h-[1.5px] bg-[#D94E28]" />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => setActiveNav("#contact")}
              className="hidden border border-[#141413] bg-[#141413] px-5 py-2 font-mono text-xs font-medium tracking-wider text-[#F4F1EA] uppercase transition-colors hover:border-[#D94E28] hover:bg-[#D94E28] sm:inline-flex"
            >
              Inquire ↗
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex size-10 flex-col items-center justify-center gap-1.5 border border-[#D6D0C4] text-[#141413] lg:hidden"
            >
              <span className="h-[1.5px] w-5 bg-current" />
              <span className="h-[1.5px] w-5 bg-current" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col border-t border-[#D6D0C4] bg-[#F4F1EA] px-6 py-4 lg:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveNav(item.href)
                  setMobileMenuOpen(false)
                }}
                className={`border-b border-[#E5E0D5] py-3 font-mono text-xs tracking-wider uppercase ${
                  activeNav === item.href
                    ? "font-semibold text-[#D94E28]"
                    : "text-[#57534E]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* Editorial Hero Spread */}
        <section
          id="home"
          className="mx-auto max-w-[1320px] scroll-mt-24 px-6 pt-10 pb-20 sm:px-10 lg:pt-14 lg:pb-24"
        >
          {/* Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6D0C4] pb-4 font-mono text-[11px] tracking-widest text-[#57534E] uppercase">
            <span>Web Designer &amp; Front-End Architect · Surat, India</span>
            <span className="flex items-center gap-2 text-[#141413]">
              <span className="inline-block size-2 bg-[#D94E28]" />
              CodedThemes · Dec 2016 – Present
            </span>
          </div>

          {/* Oversized Serif Masthead */}
          <div className="pt-10 pb-10 lg:pt-14 lg:pb-12">
            <h1 className="font-serif text-5xl leading-[0.98] tracking-tight text-[#141413] sm:text-7xl lg:text-[88px]">
              Interfaces built with{" "}
              <em className="font-serif text-[#D94E28] italic">
                architectural
              </em>{" "}
              precision.
            </h1>
          </div>

          {/* Two-Column Editorial Spread */}
          <div className="grid items-start gap-10 border-t border-[#D6D0C4] pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div className="flex flex-col justify-between gap-10">
              <div className="flex flex-col gap-6">
                <p className="max-w-xl text-lg leading-relaxed text-[#44403C] sm:text-xl">
                  I&apos;m{" "}
                  <strong className="font-semibold text-[#141413]">
                    ViralKumar M. Dhimmar
                  </strong>{" "}
                  — a Web Designer with 10+ years of experience crafting
                  enterprise admin dashboards, SaaS UI kits, Tailwind &amp;
                  Bootstrap themes, and Webflow/Framer websites.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#portfolio"
                    className="inline-flex items-center gap-2 border border-[#141413] bg-[#141413] px-7 py-3.5 font-mono text-xs font-medium tracking-wider text-[#F4F1EA] uppercase transition-colors hover:border-[#D94E28] hover:bg-[#D94E28]"
                  >
                    Explore Archive →
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center border border-[#141413] px-7 py-3.5 font-mono text-xs font-medium tracking-wider text-[#141413] uppercase transition-colors hover:bg-[#ECE7DD]"
                  >
                    Direct Contact
                  </a>
                </div>

                <div className="pt-2">
                  <SocialLinks />
                </div>
              </div>

              {/* Swiss Key Figures Ledger */}
              <div className="grid grid-cols-3 border-t border-b border-[#D6D0C4]">
                {STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col gap-1 py-6 ${
                      idx > 0 ? "border-l border-[#D6D0C4] pl-5 sm:pl-7" : ""
                    } ${idx < STATS.length - 1 ? "pr-4 sm:pr-6" : ""}`}
                  >
                    <span className="font-serif text-4xl text-[#141413] sm:text-5xl">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-[#57534E] uppercase">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Editorial Portrait Plate */}
            <figure className="border border-[#D6D0C4] bg-[#ECE7DD] p-3">
              <div className="relative aspect-[4/4.3] overflow-hidden bg-[#E2DDD2]">
                <img
                  src="/portfolio/man-portrait.png"
                  alt="ViralKumar M. Dhimmar"
                  className="size-full object-cover object-top grayscale contrast-110"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between border-t border-[#D6D0C4] pt-2.5 font-mono text-[11px] tracking-wider text-[#57534E] uppercase">
                <span>Fig. 01 — ViralKumar Dhimmar</span>
                <span className="text-[#D94E28]">10+ Yrs Exp</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 01 — Practice / Capabilities Index */}
        <section
          id="services"
          className="mx-auto max-w-[1320px] scroll-mt-24 border-t border-[#141413] px-6 py-20 sm:px-10"
        >
          <div className="grid gap-6 lg:grid-cols-[0.4fr_0.6fr]">
            <div>
              <span className="font-mono text-xs tracking-widest text-[#D94E28] uppercase">
                01 — Practice
              </span>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#141413] sm:text-5xl">
                Capabilities &amp; Craft
              </h2>
            </div>
            <p className="max-w-xl self-end text-base leading-relaxed text-[#57534E]">
              Every product is engineered from first principles: clean semantic
              markup, modular design tokens, and responsive layouts built to
              last.
            </p>
          </div>

          <div className="mt-12 grid border-t border-l border-[#D6D0C4] md:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between gap-6 border-r border-b border-[#D6D0C4] bg-[#F4F1EA] p-7 transition-colors hover:bg-[#ECE7DD]/70 sm:p-9"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-widest text-[#D94E28]">
                      {service.index} / {service.tag.toUpperCase()}
                    </span>
                    <ServiceIcon id={service.id} />
                  </div>
                  <h3 className="font-serif text-2xl text-[#141413] sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
                    {service.description}
                  </p>
                </div>

                <p className="border-t border-[#D6D0C4] pt-4 font-mono text-xs text-[#57534E]">
                  {service.deliverables.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 02 — Selected Work / Archive */}
        <section
          id="portfolio"
          className="mx-auto max-w-[1320px] scroll-mt-24 border-t border-[#141413] px-6 py-20 sm:px-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs tracking-widest text-[#D94E28] uppercase">
                02 — Archive
              </span>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#141413] sm:text-5xl">
                Selected Work
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter portfolio projects"
              className="flex flex-wrap items-center gap-6 border-b border-[#D6D0C4]"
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
                    className={`cursor-pointer border-b-2 pb-3 font-mono text-xs tracking-wider uppercase transition-colors ${
                      isActive
                        ? "border-[#D94E28] font-semibold text-[#141413]"
                        : "border-transparent text-[#57534E] hover:text-[#141413]"
                    }`}
                  >
                    {filter} ({count})
                  </button>
                )
              })}
            </div>
          </div>

          {/* Featured Flagship Spread */}
          {featuredProject && (
            <article
              onClick={() => setSelectedProject(featuredProject)}
              className="group mt-10 grid cursor-pointer border border-[#D6D0C4] bg-[#ECE7DD]/60 transition-colors hover:border-[#141413] lg:grid-cols-[1.15fr_0.85fr]"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[#D6D0C4] bg-[#E2DDD2] lg:aspect-auto lg:border-r lg:border-b-0">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.name}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 p-7 sm:p-10">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between font-mono text-xs text-[#D94E28] uppercase">
                    <span>Featured Flagship</span>
                    <span className="text-[#57534E]">
                      {featuredProject.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl text-[#141413] sm:text-4xl">
                    {featuredProject.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
                    {featuredProject.description}
                  </p>
                  <ul className="mt-2 flex flex-col gap-2 border-t border-[#D6D0C4] pt-4 text-sm text-[#44403C]">
                    {featuredProject.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="font-mono text-[#D94E28]">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D6D0C4] pt-4">
                  <span className="font-mono text-xs text-[#57534E]">
                    {featuredProject.tags.join(" · ")}
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#141413] uppercase group-hover:text-[#D94E28]">
                    Inspect Case →
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* 2-Column Editorial Gallery */}
          <div
            key={activeFilter}
            className="mt-8 grid gap-8 md:grid-cols-2"
          >
            {gridProjects.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group flex cursor-pointer flex-col border border-[#D6D0C4] bg-[#F4F1EA] transition-colors hover:border-[#141413]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#D6D0C4] bg-[#E2DDD2]">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-[#57534E] uppercase">
                      <span>
                        {String(idx + (featuredProject ? 2 : 1)).padStart(
                          2,
                          "0"
                        )}{" "}
                        / {project.category}
                      </span>
                      <span className="text-[#D94E28] opacity-0 transition-opacity group-hover:opacity-100">
                        Inspect →
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#141413] transition-colors group-hover:text-[#D94E28] sm:text-[28px]">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {project.description}
                    </p>
                  </div>

                  <div className="border-t border-[#D6D0C4] pt-3.5 font-mono text-xs text-[#57534E]">
                    {project.tags.join(" · ")}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 03 — Curriculum Vitae & Technical Specification */}
        <section
          id="about"
          className="mx-auto max-w-[1320px] scroll-mt-24 border-t border-[#141413] px-6 py-20 sm:px-10"
        >
          <div className="grid gap-6 lg:grid-cols-[0.4fr_0.6fr]">
            <div>
              <span className="font-mono text-xs tracking-widest text-[#D94E28] uppercase">
                03 — Curriculum Vitae
              </span>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#141413] sm:text-5xl">
                Experience &amp; Stack
              </h2>
            </div>
            <p className="max-w-xl self-end text-base leading-relaxed text-[#57534E]">
              At CodedThemes, I manage the complete front-end lifecycle—from
              requirement analysis and visual architecture to optimization,
              documentation, and global template releases.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {/* Experience & Education Ledger */}
            <div>
              <h3 className="border-b border-[#141413] pb-3 font-mono text-xs font-semibold tracking-widest text-[#141413] uppercase">
                Experience &amp; Education
              </h3>

              <div className="divide-y divide-[#D6D0C4]">
                <div className="grid gap-2 py-6 sm:grid-cols-[150px_1fr]">
                  <span className="font-mono text-xs font-medium text-[#D94E28]">
                    2016 — PRESENT
                  </span>
                  <div>
                    <h4 className="font-serif text-2xl text-[#141413]">
                      Web Designer — CodedThemes
                    </h4>
                    <p className="mt-1 text-sm text-[#57534E]">
                      Surat, India · Enterprise Admin Templates, SaaS UI Kits
                      &amp; Design Systems (10 Years)
                    </p>
                  </div>
                </div>

                <div className="grid gap-2 py-6 sm:grid-cols-[150px_1fr]">
                  <span className="font-mono text-xs text-[#57534E]">
                    2015 — 2016
                  </span>
                  <div>
                    <h4 className="font-serif text-2xl text-[#141413]">
                      Master of Computer Application (MCA)
                    </h4>
                    <p className="mt-1 text-sm text-[#57534E]">
                      Uka Tarsadia University, Bardoli
                    </p>
                  </div>
                </div>

                <div className="grid gap-2 py-6 sm:grid-cols-[150px_1fr]">
                  <span className="font-mono text-xs text-[#57534E]">
                    2012 — 2015
                  </span>
                  <div>
                    <h4 className="font-serif text-2xl text-[#141413]">
                      Bachelor of Computer Applications (BCA)
                    </h4>
                    <p className="mt-1 text-sm text-[#57534E]">
                      Veer Narmad South Gujarat University, Surat
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Specification Table */}
            <div>
              <h3 className="border-b border-[#141413] pb-3 font-mono text-xs font-semibold tracking-widest text-[#141413] uppercase">
                Technical Specification
              </h3>

              <div className="divide-y divide-[#D6D0C4]">
                {STACK_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="grid gap-2 py-6 sm:grid-cols-[180px_1fr]"
                  >
                    <span className="font-mono text-xs font-medium text-[#57534E] uppercase">
                      {group.category}
                    </span>
                    <p className="text-sm leading-relaxed font-medium text-[#141413]">
                      {group.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 — Direct Contact Colophon */}
        <section
          id="contact"
          className="mx-auto max-w-[1320px] scroll-mt-24 px-6 pb-20 sm:px-10"
        >
          <div className="grid items-center gap-10 bg-[#141413] p-8 text-[#F4F1EA] sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
            <div className="flex flex-col gap-5">
              <span className="font-mono text-xs tracking-widest text-[#D94E28] uppercase">
                04 — Direct Inquiry
              </span>
              <h2 className="font-serif text-4xl leading-[1.05] sm:text-6xl">
                Let&apos;s build something{" "}
                <em className="font-serif text-[#D94E28] italic">considered</em>{" "}
                together.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#B7B2A6] sm:text-base">
                Available for admin dashboard architecture, SaaS UI kits,
                Tailwind/Bootstrap builds, and Webflow/Framer websites.
              </p>
              <div className="pt-2">
                <SocialLinks dark />
              </div>
            </div>

            <div className="flex flex-col divide-y divide-white/15 border border-white/15">
              <div className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-widest text-[#78716C] uppercase">
                    Email
                  </span>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="mt-1 block truncate font-mono text-sm text-[#F4F1EA] hover:text-[#D94E28]"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 cursor-pointer border border-white/25 px-3.5 py-1.5 font-mono text-xs text-[#F4F1EA] uppercase transition-colors hover:border-[#D94E28] hover:bg-[#D94E28]"
                >
                  {copiedEmail ? "Copied!" : "Copy"}
                </button>
              </div>

              <div className="p-5">
                <span className="block font-mono text-[10px] tracking-widest text-[#78716C] uppercase">
                  Phone
                </span>
                <a
                  href="tel:+919913372802"
                  className="mt-1 block font-mono text-sm text-[#F4F1EA] hover:text-[#D94E28]"
                >
                  (+91) 9913372802
                </a>
              </div>

              <div className="flex items-center justify-between p-5">
                <div>
                  <span className="block font-mono text-[10px] tracking-widest text-[#78716C] uppercase">
                    Location
                  </span>
                  <span className="mt-1 block font-mono text-sm text-[#F4F1EA]">
                    Navsari, Gujarat, India
                  </span>
                </div>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="bg-[#D94E28] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#F4F1EA] uppercase transition-colors hover:bg-[#F4F1EA] hover:text-[#141413]"
                >
                  Email Me ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border border-[#141413] bg-[#F4F1EA] shadow-2xl"
          >
            <div className="relative aspect-[16/9] border-b border-[#D6D0C4] bg-[#E2DDD2]">
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="size-full object-cover"
              />
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 flex size-9 cursor-pointer items-center justify-center border border-[#141413] bg-[#F4F1EA] font-mono text-sm text-[#141413] transition-colors hover:bg-[#D94E28] hover:text-[#F4F1EA]"
              >
                ✕
              </button>
            </div>
            <div className="flex flex-col gap-4 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3
                  id="modal-project-title"
                  className="font-serif text-3xl text-[#141413]"
                >
                  {selectedProject.name}
                </h3>
                <span className="font-mono text-xs font-semibold tracking-wider text-[#D94E28] uppercase">
                  {selectedProject.category}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#57534E] sm:text-base">
                {selectedProject.description}
              </p>
              <ul className="flex flex-col gap-2 border-t border-b border-[#D6D0C4] py-4 text-sm text-[#44403C]">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-[#D94E28]">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="font-mono text-xs text-[#57534E]">
                  {selectedProject.tags.join(" · ")}
                </span>
                <a
                  href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
                    `Inquiry about ${selectedProject.name}`
                  )}`}
                  className="border border-[#141413] bg-[#141413] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#F4F1EA] uppercase transition-colors hover:border-[#D94E28] hover:bg-[#D94E28]"
                >
                  Inquire Similar ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Colophon */}
      <footer className="border-t border-[#D6D0C4] px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="font-mono text-xs text-[#57534E]">
            © {new Date().getFullYear()} VIRALKUMAR M. DHIMMAR · NAVSARI, INDIA
          </span>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs tracking-wider text-[#57534E] uppercase"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveNav(item.href)}
                className="transition-colors hover:text-[#D94E28]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}
