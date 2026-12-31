import type { ReactNode } from "react"
import type { Metadata } from "next"

import "./globals.css"

export const metadata: Metadata = {
  title: "ViralKumar M. Dhimmar — Web Designer & Front-End Architect",
  description:
    "Web Designer at CodedThemes with 10+ years of experience crafting enterprise admin dashboards, SaaS UI kits, Tailwind/Bootstrap themes, and Webflow/Framer websites.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="overflow-x-clip bg-[#F4F1EA] text-[#141413] antialiased">
        {children}
      </body>
    </html>
  )
}
