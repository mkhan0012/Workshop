import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Gauge, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import PsiCalculatorClient from "@/components/PsiCalculatorClient";
import RfqButton from "@/components/RfqButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bharathydraulics.site"),
  alternates: {
    canonical: "/psi-calculator",
  },
  title: "Free Hydraulic PSI Calculator & BAR Converter | Bharat Hydraulics",
  description:
    "Free online hydraulic PSI measurement suite: convert PSI to BAR, MPa, and kg/cm², calculate hydraulic cylinder tonnage & operating PSI, size hose bore by LPM flow, and check 4:1 burst ratings.",
  keywords:
    "hydraulic PSI calculator, PSI to BAR converter, BAR to PSI calculator, hydraulic cylinder force calculator, hose burst pressure calculator, MPa to PSI converter, hydraulic hose size calculator LPM, free hydraulic engineering tool India",
  openGraph: {
    title: "Free Hydraulic PSI, Cylinder Force & Hose Size Calculator | Bharat Hydraulics",
    description:
      "Measure operating PSI, convert BAR/MPa/kg·cm², calculate hydraulic ram force in metric tons, and match ISO/DIN hose ratings for free.",
    url: "https://www.bharathydraulics.site/psi-calculator",
    siteName: "Bharat Hydraulics",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.bharathydraulics.site/hero.webp",
        width: 1200,
        height: 630,
        alt: "Bharat Hydraulics Free Hydraulic PSI Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Hydraulic PSI Calculator & BAR Converter | Bharat Hydraulics",
    description:
      "Measure PSI, BAR, MPa, cylinder force (Tons), and 4:1 hydraulic hose burst ratings free online.",
    images: ["https://www.bharathydraulics.site/hero.webp"],
  },
};

export default function PsiCalculatorPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Bharat Hydraulics Free Hydraulic PSI & Force Measurement Suite",
    url: "https://www.bharathydraulics.site/psi-calculator",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    provider: {
      "@type": "LocalBusiness",
      name: "Bharat Hydraulics",
      url: "https://www.bharathydraulics.site",
    },
    featureList: [
      "Bidirectional PSI, BAR, MPa, kg/cm2, and kPa pressure converter",
      "Hydraulic cylinder extend/retract tonnage and required operating PSI calculator",
      "Pump flow rate (LPM) to optimal hydraulic hose bore size selector",
      "ISO 18752 / DIN EN 853 / 856 working and 4:1 burst PSI reference chart",
    ],
  };

  const faqItems = [
    {
      q: "How do I convert hydraulic PSI to BAR accurately?",
      a: "Divide PSI by 14.5038 (or multiply PSI by 0.0689476) to get BAR. For example, 5,075 PSI equals 350 BAR, and 6,000 PSI equals approximately 413.7 BAR.",
    },
    {
      q: "What is the 4:1 safety factor on hydraulic hose PSI ratings?",
      a: "Industrial DIN EN 853/856 and SAE 100R hydraulic hoses are engineered with a minimum 4:1 burst-to-working pressure ratio. A 4SP 3/4\" hose rated for 5,075 PSI (350 BAR) working pressure must withstand at least 20,300 PSI before bursting.",
    },
    {
      q: "How do I calculate the PSI required to lift a load with a hydraulic cylinder?",
      a: "Divide the required force (Newtons) by the piston area (mm²) to get MPa, then multiply by 145.038 to get PSI. You can enter your target load in metric tons and piston bore diameter directly in our free Cylinder Calculator above.",
    },
    {
      q: "Is the Bharat Hydraulics PSI measurement tool free for plant teams?",
      a: "Yes. Our PSI converter, cylinder force calculator, LPM bore sizer, and working/burst pressure charts are 100% free with zero login required for plant engineers, maintenance crews, and fleet supervisors.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="bg-[#F8FAFC] min-h-screen pt-28 pb-24">
        {/* Breadcrumb */}
        <div className="container mx-auto px-6 mb-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-500">
            <Link href="/" className="hover:text-[#FF6A00] transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#061326] font-bold">Free Hydraulic PSI Calculator</span>
          </nav>
        </div>

        {/* Hero Header */}
        <section className="container mx-auto px-6 mb-12">
          <div className="bg-[#061326] rounded-3xl p-8 md:p-14 text-white relative overflow-hidden shadow-2xl border border-white/10">
            <div className="absolute inset-0 bg-engineering-grid opacity-60 pointer-events-none" />
            <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#FF6A00]/15 rounded-full blur-[130px] pointer-events-none" />

            <div className="relative z-10 max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-400 mb-5">
                <Gauge size={14} />
                <span>100% Free Engineering Utility · No Login Required</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.06] mb-5">
                Hydraulic <span className="text-[#FF6A00]">PSI Measurement</span>{" "}
                &amp; Pressure Calculator
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl mb-7">
                Built free for plant engineers, maintenance leads, and field mechanics: measure and convert <strong>PSI, BAR, MPa, and kg/cm²</strong>, calculate hydraulic cylinder tonnage and operating PSI, size hose bore by pump LPM, and verify DIN/SAE 4:1 burst safety ratings instantly.
              </p>

              <div className="flex flex-wrap gap-3 font-mono text-xs">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                  <CheckCircle2 size={14} className="text-[#FF6A00]" />
                  <span>PSI ↔ BAR ↔ MPa ↔ kg/cm²</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                  <CheckCircle2 size={14} className="text-[#FF6A00]" />
                  <span>Cylinder Force &amp; Tonnage</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                  <CheckCircle2 size={14} className="text-[#FF6A00]" />
                  <span>4:1 Burst Rating Lookup</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Calculator Suite */}
        <section className="container mx-auto px-6 mb-20">
          <PsiCalculatorClient />
        </section>

        {/* Engineering Reference & FAQ */}
        <section className="container mx-auto px-6 max-w-5xl mb-20">
          <div className="text-center mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF6A00] block mb-2">
              Engineering Reference
            </span>
            <h2 className="text-3xl font-black text-[#061326]">
              Hydraulic Pressure &amp; PSI Measurement FAQ
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqItems.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <h3 className="font-bold text-lg text-[#061326] mb-2">{item.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Enterprise CTA */}
        <section className="container mx-auto px-6">
          <div className="bg-[#061326] rounded-3xl p-8 md:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/10 shadow-2xl">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#FF6A00] uppercase tracking-wider mb-2">
                <ShieldCheck size={15} />
                <span>Need Custom Assemblies Built to Your Measured PSI?</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black mb-2">
                15-Minute Custom Fabrication in Rajgangpur &amp; 24/7 Odisha Dispatch
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                Share your calculated PSI, hose bore, and end fittings—we stock 1SN, 2SN, 4SP, 4SH, and R15 assemblies up to 6,450 PSI.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
              <RfqButton
                service="Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)"
                details="Inquiry from Free Hydraulic PSI Calculator page."
                className="min-h-[48px] bg-[#FF6A00] hover:bg-[#e65f00] text-white px-7 py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <span>Submit Spec RFQ</span>
                <ArrowRight size={14} />
              </RfqButton>
              <Link
                href="/#hose-builder"
                className="min-h-[48px] bg-white/10 hover:bg-white/15 border border-white/15 text-white px-7 py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <span>Open Hose Builder</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
