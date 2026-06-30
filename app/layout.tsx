import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://kirandabbiril.com";
const SITE_TITLE = "Kiran Dabbiril — Business, Data & Risk Analyst";
const SITE_DESCRIPTION =
  "Kiran Dabbiril is a Business Analyst, Data Analyst, and Risk Analyst transforming data into business decisions through analytics, machine learning, and risk intelligence. M.S. Data Analytics Engineering, George Mason University.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Kiran Dabbiril",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Kiran Dabbiril",
    "Business Analyst",
    "Data Analyst",
    "Risk Analyst",
    "Fraud Analyst",
    "Decision Science",
    "Strategy Analyst",
    "Credit Risk",
    "Data Analytics Portfolio",
  ],
  authors: [{ name: "Kiran Dabbiril" }],
  creator: "Kiran Dabbiril",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Kiran Dabbiril Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kiran Dabbiril — Business, Data & Risk Analyst",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kiran Dabbiril",
  jobTitle: "Business Analyst, Data Analyst, Risk Analyst",
  url: SITE_URL,
  email: "mailto:kirandabbiril2207@gmail.com",
  sameAs: [
    "https://www.linkedin.com/in/kiran2207/",
    "https://github.com/kirandabbiril",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "George Mason University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fairfax",
    addressRegion: "VA",
    addressCountry: "US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-text">
        {children}
      </body>
    </html>
  );
}
