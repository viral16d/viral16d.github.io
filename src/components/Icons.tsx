import type { ServiceId } from "@/data/portfolio"

export function ServiceIcon({ id }: { id: ServiceId }) {
  const common = "size-5 text-[#D94E28]"
  switch (id) {
    case "frontend":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={common} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
        </svg>
      )
    case "tailwind-bootstrap":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={common} aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="5" rx="1" />
          <rect x="13" y="10" width="8" height="11" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
        </svg>
      )
    case "webflow-framer":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={common} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 4 9l8 6 8-6-8-6ZM4 15l8 6 8-6" />
        </svg>
      )
    case "ui-architecture":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={common} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5" />
        </svg>
      )
    case "performance-seo":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={common} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      )
    case "fullstack-workflow":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={common} aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      )
  }
}

export function SocialLinks({ dark = false }: { dark?: boolean }) {
  const linkClass = dark
    ? "font-mono text-xs uppercase tracking-wider text-[#B7B2A6] transition-colors hover:text-[#D94E28]"
    : "font-mono text-xs uppercase tracking-wider text-[#57534E] transition-colors hover:text-[#D94E28]"

  return (
    <div className="flex flex-wrap items-center gap-5">
      <a
        href="https://www.linkedin.com/in/viral-dhimmar"
        target="_blank"
        rel="noreferrer"
        className={linkClass}
      >
        LinkedIn ↗
      </a>
      <a href="mailto:viraldhimmar161294@gmail.com" className={linkClass}>
        Email ↗
      </a>
      <a href="#portfolio" className={linkClass}>
        Dribbble
      </a>
      <a href="#portfolio" className={linkClass}>
        Behance
      </a>
    </div>
  )
}
