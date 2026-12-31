import type { ReactNode } from "react"
import type { Metadata } from "next"

import "./globals.css"

export const metadata: Metadata = {
  title: "ViralKumar M. Dhimmar — Web Developer Portfolio",
  description:
    "Web Designer at CodedThemes with 10 years of experience crafting responsive admin dashboards, SaaS UI kits, Tailwind themes, and Webflow/Framer websites.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="overflow-x-clip bg-neutral-950 text-neutral-100 antialiased">
        {children}
      </body>
    </html>
  )
}
