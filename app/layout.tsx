import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Sandra Merveille | Frontend Software Engineer",
  description:
    "Frontend Software Engineer specialized in React, NextJS, state management, and deterministic UI systems. Open to remote opportunities.",
  keywords: [
    "Frontend Engineer",
    "React Developer",
    "NextJS Developer",
    "JavaScript Engineer",
    "Remote Frontend Developer",
  ],
  authors: [{ name: "Sandra Merveille" }],
  openGraph: {
    title: "Sandra Merveille | Frontend Engineer",
    description:
      "Building structured and scalable frontend systems for global companies.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
<html lang="en" suppressHydrationWarning>
        <body suppressHydrationWarning>{children}</body>
    </html>
  )
}