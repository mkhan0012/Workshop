// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

import { MapPin, Mail, Clock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import QuotePopup from "@/components/QuotePopup";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bharathydraulics.site"),
  alternates: {
    canonical: "/",
  },
  title: "Bharat Hydraulics | Enterprise Fluid Power & Hydraulic Engineering — Odisha",
  description: "Tier-1 hydraulic hose assemblies, precision multi-spiral crimping up to 6,000+ PSI, and 24/7 plant breakdown engineering across Rajgangpur, Jharsuguda, Rourkela, Sundargarh & Keonjhar.",
  keywords: "hydraulic repair shop near me, hydraulic repair shop Rajgangpur, hydraulic hose repair Odisha, hydraulic PSI calculator, PSI to BAR converter, hydraulic cylinder force calculator, 4SP 4SH spiral hydraulic hose Odisha, industrial hose supplier Jharsuguda, hydraulic hose supplier Rourkela, smelter fire sleeve hose Odisha, excavator hose repair, JCB hose repair near me, hydraulic fittings BSP JIC ORFS DIN, bharat hydraulics, BH-TAG asset tagging",
  openGraph: {
    title: "Bharat Hydraulics | Enterprise Fluid Power & Hydraulic Engineering — Odisha",
    description: "Precision ISO/DIN/SAE hydraulic hose assemblies up to 6,000+ PSI, BH-TAG asset tracking, and 24/7 mobile dispatch for plants, smelters, and mining fleets across Odisha.",
    siteName: "Bharat Hydraulics",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.bharathydraulics.site/hero.webp",
        width: 1200,
        height: 630,
        alt: "Bharat Hydraulics Engineering Workshop Rajgangpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat Hydraulics | Enterprise Fluid Power & Hydraulic Engineering",
    description: "Precision hydraulic hose assemblies up to 6,000+ PSI and 24/7 plant breakdown support across Odisha's industrial belt.",
    images: ["https://www.bharathydraulics.site/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Bharat Hydraulics",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "AutoPartsStore", "HardwareStore"],
  "name": "Bharat Hydraulics",
  "description": "Industrial fluid power and hydraulic engineering workshop in Rajgangpur, Odisha. Precision custom hose crimping (1SN, 2SN, 4SP, 4SH, R15), OEM-spec adapters, and 24/7 on-site breakdown support across Sundargarh, Rourkela, Jharsuguda, and Keonjhar.",
  "image": "https://www.bharathydraulics.site/logo2.webp",
  "url": "https://www.bharathydraulics.site",
  "email": "info@bharathydraulics.site",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Industrial Estate",
    "addressLocality": "Rajgangpur",
    "addressRegion": "Odisha",
    "postalCode": "770017",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "22.1896",
    "longitude": "84.5828"
  },
  "areaServed": [
    { "@type": "City", "name": "Rajgangpur" },
    { "@type": "City", "name": "Rourkela" },
    { "@type": "City", "name": "Jharsuguda" },
    { "@type": "City", "name": "Sundargarh" },
    { "@type": "City", "name": "Keonjhar" }
  ],
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "08:30",
    "closes": "19:00"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#061326" />
        <link
          rel="preload"
          as="image"
          href="/hero.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`antialiased flex flex-col min-h-screen bg-[var(--color-background)] ${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} font-sans`}>
        <SmoothScroll>
          {/* Google Analytics */}
          <Script
            strategy="afterInteractive"
            src="https://www.googletagmanager.com/gtag/js?id=G-VPNWDC99M7"
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-VPNWDC99M7', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />

          {/* Enterprise Procurement & Engineering Status Bar */}
          <div className="bg-[#061326] text-slate-300 text-[11px] py-2 hidden md:block border-b border-white/10 font-mono">
            <div className="container mx-auto px-6 flex justify-between items-center tracking-wide">
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-1.5 text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>PLANT HUB: RAJGANGPUR (ODISHA)</span>
                </span>
                <span className="text-white/20">|</span>
                <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <ShieldCheck size={13} className="text-[#FF6A00]" />
                  <span>ISO 18752 · DIN EN 856 · SAE 100R</span>
                </span>
                <span className="text-white/20">|</span>
                <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <Mail size={13} className="text-[#FF6A00]" />
                  <a href="mailto:info@bharathydraulics.site" className="hover:underline">info@bharathydraulics.site</a>
                </span>
              </div>
              <div className="flex items-center gap-4 text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Clock size={12} className="text-[#FF6A00]" />
                  <span>MON–SAT 08:30–19:00 · 24/7 BREAKDOWN DESK</span>
                </span>
              </div>
            </div>
          </div>

          <Navbar />

          <main className="flex-grow">{children}</main>

          {/* Enterprise Corporate Footer */}
          <footer className="bg-[#061326] text-white pt-20 pb-8 relative overflow-hidden border-t border-white/10" aria-label="Site Footer">
            <div className="absolute inset-0 bg-engineering-grid opacity-40 pointer-events-none" />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF6A00]/5 rounded-full blur-[130px] -mr-40 -mt-40 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
              <h2 className="sr-only">Footer Information &amp; Navigation</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 xl:gap-12 border-b border-white/10 pb-14 mb-8">

                {/* Column 1: Brand & Positioning */}
                <div className="lg:col-span-1 space-y-5">
                  <Link href="/" className="inline-block relative w-[200px] h-[55px] group">
                    <Image
                      src="/logo2.webp"
                      alt="Bharat Hydraulics Logo"
                      fill
                      priority
                      sizes="200px"
                      className="object-contain object-left group-hover:opacity-85 transition-opacity brightness-0 invert"
                    />
                  </Link>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Precision hydraulic assemblies, high-pressure spiral hoses, and zero-downtime plant engineering serving Odisha&apos;s aluminium, steel, power, and mining corridors.
                  </p>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-mono text-[11px] text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                    <span>GST-COMPLIANT B2B PROCUREMENT</span>
                  </div>
                </div>

                {/* Column 2: Regional Industrial Hubs */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest mb-6 text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF6A00] rounded-full" />
                    <span>Industrial Corridors</span>
                  </h3>
                  <ul className="space-y-1 text-slate-400 text-sm">
                    <li><Link href="/services/hydraulic-hose-repair" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">Hose Assembly &amp; Repair</Link></li>
                    <li><Link href="/locations/jharsuguda" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">Jharsuguda Aluminium &amp; Power Belt</Link></li>
                    <li><Link href="/locations/rourkela" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">Rourkela &amp; Kalunga Steel Corridor</Link></li>
                    <li><Link href="/locations/keonjhar" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">Keonjhar &amp; Barbil Mining Belt</Link></li>
                    <li><Link href="/locations/sundargarh" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">Sundargarh District Dispatch</Link></li>
                    <li><Link href="/about" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">Engineering Profile &amp; Story</Link></li>
                  </ul>
                </div>

                {/* Column 3: Engineering Capabilities */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest mb-6 text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF6A00] rounded-full" />
                    <span>Engineering Systems</span>
                  </h3>
                  <ul className="space-y-1 text-slate-400 text-sm">
                    <li><Link href="/psi-calculator" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px] text-emerald-400 font-semibold">Free Hydraulic PSI Calculator</Link></li>
                    <li><Link href="/#hose-builder" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">Interactive Hose Spec Builder</Link></li>
                    <li><Link href="/#products" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">R1, R2 &amp; 4SP/4SH/R15 Stock</Link></li>
                    <li><Link href="/#enterprise" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">BH-TAG™ Asset Tagging</Link></li>
                    <li><Link href="/#enterprise" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">Plant AMC &amp; Shutdown Kits</Link></li>
                    <li><Link href="/#products" className="hover:text-[#FF6A00] transition-colors inline-flex items-center min-h-[36px]">BSP, JIC, DIN &amp; SAE Flanges</Link></li>
                  </ul>
                </div>

                {/* Column 4: Direct Contact */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest mb-6 text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF6A00] rounded-full" />
                    <span>Procurement &amp; Dispatch</span>
                  </h3>
                  <ul className="space-y-4 text-slate-400 text-sm">
                    <li className="flex gap-3 items-start group">
                      <div className="bg-white/5 border border-white/10 p-2 rounded-lg text-[#FF6A00] shrink-0">
                        <MapPin size={16} />
                      </div>
                      <span className="leading-relaxed">Industrial Estate, Rajgangpur<br />Sundargarh, Odisha – 770017</span>
                    </li>
                    <li className="flex gap-3 items-start group">
                      <div className="bg-white/5 border border-white/10 p-2 rounded-lg text-[#FF6A00] shrink-0">
                        <Mail size={16} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-slate-500 block uppercase">RFQ &amp; Technical Desk</span>
                        <a href="mailto:info@bharathydraulics.site" className="font-semibold text-white hover:text-[#FF6A00] transition-colors">
                          info@bharathydraulics.site
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-3 items-start group">
                      <div className="bg-white/5 border border-white/10 p-2 rounded-lg text-[#FF6A00] shrink-0">
                        <Clock size={16} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-slate-500 block uppercase">Operating Hours</span>
                        <span className="text-slate-300">Mon – Sat: 8:30 AM – 7:00 PM</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Bottom Copyright & Legal Bar (padded bottom on mobile for thumb dock, padded right on desktop for floating RFQ button) */}
              <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 font-mono pt-4 pb-20 lg:pb-4 lg:pr-44 gap-4">
                <p className="text-center md:text-left">&copy; {new Date().getFullYear()} BHARAT HYDRAULICS · PRECISION FLUID POWER &amp; INDUSTRIAL HOSE ENGINEERING.</p>
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 shrink-0">
                  <Link href="/privacy-policy" className="hover:text-white transition-colors inline-flex items-center min-h-[44px] px-1">Privacy Policy</Link>
                  <Link href="/terms-of-service" className="hover:text-white transition-colors inline-flex items-center min-h-[44px] px-1">Terms of Service</Link>
                  <Link href="/sitemap.xml" className="hover:text-white transition-colors inline-flex items-center min-h-[44px] px-1">Sitemap</Link>
                </div>
              </div>
            </div>
          </footer>

          <QuotePopup />
        </SmoothScroll>
      </body>
    </html>
  );
}
