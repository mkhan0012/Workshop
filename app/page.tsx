// app/page.tsx
"use client";

import { motion, AnimatePresence, Variants, useScroll, useTransform, useInView, animate } from "framer-motion";
import {
  Clock, ArrowRight, Factory, Mail, FileText,
  Pickaxe, Zap, Tractor, HardHat, Plus, Minus,
  ShieldCheck, Sliders, Radio, ArrowUpRight, Layers, Gauge, CheckCircle2
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import Magnetic from "@/components/Magnetic";
import HorizontalGallery from "@/components/HorizontalGallery";
import HoseConfigurator from "@/components/HoseConfigurator";
import EnterpriseAdvantage from "@/components/EnterpriseAdvantage";
import ProductShowcase from "@/components/ProductShowcase";
import { openQuoteModal } from "@/components/QuotePopup";
import { scrollToHashTarget } from "@/components/SmoothScroll";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

function AnimatedCounter({ from = 0, to }: { from?: number; to: number }) {
  const [count, setCount] = useState(to);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, amount: 0.1 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (inView && !hasAnimated.current) {
      hasAnimated.current = true;
      setCount(from);
      const controls = animate(from, to, {
        duration: 1.6,
        ease: "easeOut",
        onUpdate(value) {
          setCount(Math.round(value));
        },
      });
      return () => controls.stop();
    }
  }, [from, to, inView]);

  return (
    <span ref={nodeRef} className="inline-block tabular-nums">
      {count >= 1000 ? (count / 1000).toFixed(0) + "k" : count}
    </span>
  );
}

const OEM_BRANDS = [
  "TATA HITACHI",
  "KOMATSU",
  "CATERPILLAR",
  "JCB",
  "VOLVO CE",
  "SANY",
  "EPIROC",
  "SANDVIK",
  "LIEBHERR",
  "L&T CONSTRUCTION",
];

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 120]);

  const faqs = [
    {
      q: "Can Bharat Hydraulics support large plant procurement, shutdown kits, and GST billing?",
      a: "Yes. We provide structured HSN-coded GST invoicing, purchase-order fulfillment, pre-staged shutdown hose kits, and BH-TAG™ lifecycle asset tracking for aluminium smelters, captive power plants, steel rolling mills, and mining fleets across Odisha.",
    },
    {
      q: "Where is Bharat Hydraulics physically located?",
      a: "Our physical engineering workshop and inventory hub is located in Industrial Estate, Rajgangpur, Odisha (PIN 770017), housing high-tonnage multi-spiral crimping presses, precision skivers, digital micrometers, and 500+ fitting standards.",
    },
    {
      q: "Do you provide on-site hydraulic repair and emergency dispatch across Odisha's industrial belt?",
      a: "Yes. From our Rajgangpur headquarters, we operate rapid 24/7 emergency dispatch across Sundargarh district (Kansbahal, Kalunga, Vedvyas, Kutra) and direct highway logistics to Rourkela, Jharsuguda, and Keonjhar/Barbil.",
    },
    {
      q: "How fast can you fabricate a custom hydraulic hose assembly?",
      a: "Walk-in samples at our Rajgangpur workshop are measured, square-cut, skived, crimped, micrometer-verified, and pneumatically flushed within 10 to 15 minutes. Tagged assemblies (BH-TAG™) can be reordered by code with zero wait.",
    },
    {
      q: "What hose standards and pressure ratings do you stock?",
      a: "We stock 1SN (R1), 2SN (R2), 4SP, 4SH, R12, R13, and R15 multi-spiral wire hoses rated up to 6,000+ PSI (420+ Bar), alongside Pyro-Jacket fire sleeves and HDPE abrasion guards complying with ISO 18752, DIN EN 856, and SAE 100R.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const industries = [
    {
      name: "Aluminium Smelters & Power Plants",
      icon: Zap,
      desc: "Heat-shielded Pyro-Jacket assemblies, high-reliability turbine/potline fluid lines, and planned shutdown kits.",
    },
    {
      name: "Steel Mills & Metallurgy",
      icon: Factory,
      desc: "Extreme-impulse 4SP/4SH spiral hoses and thermal fire sleeves built for rolling stands and continuous casters.",
    },
    {
      name: "Mining & Heavy Earthmovers",
      icon: Pickaxe,
      desc: "OEM-spec lines for Tata Hitachi, Komatsu, CAT shovels, rock breakers, and heavy mining tippers.",
    },
    {
      name: "Civil & EPC Infrastructure",
      icon: HardHat,
      desc: "Rapid turnaround replacements for mobile cranes, piling rigs, backhoe loaders, and transit mixers.",
    },
    {
      name: "Cement, Crushers & Transport",
      icon: Tractor,
      desc: "Abrasion-guarded assemblies for stone crushers, wheel loaders, tipping trailers, and haulage fleets.",
    },
  ];

  const quickSolutions = [
    {
      title: "Excavator & JCB Hose Blowout",
      desc: "Instant 15-minute while-you-wait replication in Rajgangpur or rapid van dispatch across Sundargarh.",
      specs: "1SN / 2SN / 4SP up to 5,800 PSI",
      img: "/otherpic.webp",
    },
    {
      title: "Precision Crimping & Calibration",
      desc: "High-tonnage radial crimping with digital micrometer checks, internal skiving, and clean flushing.",
      specs: "±0.02 mm Crimp Tolerance",
      img: "/Machine.webp",
    },
    {
      title: "Multi-Spiral & Smelter Fire Lines",
      desc: "4SP/4SH/R15 assemblies paired with silicone Pyro-Jacket fire sleeves for violent surge and heat zones.",
      specs: "Rated up to 6,450 PSI (445 Bar)",
      img: "/Hose.webp",
    },
    {
      title: "BSP, JIC, ORFS & SAE Flanges",
      desc: "500+ precision adapter, swivel, quick-release coupling (QRC), and split-flange variants ready on shelf.",
      specs: "SAE Code 61 / 62 & Metric DIN",
      img: "/hosecomponent.webp",
    },
  ];

  const coverageHubs = [
    {
      name: "Rajgangpur (HQ & Engineering Hub)",
      type: "Physical Workshop & Store",
      desc: "Primary multi-spiral crimping workshop, skiving bay, and bulk fittings warehouse. Walk in for 15-minute precision assembly.",
      badge: "Main Plant Hub",
      link: "/about",
    },
    {
      name: "Jharsuguda Industrial & Power Belt",
      type: "Aluminium & Thermal Corridor",
      desc: "Serving smelter potlines, captive power stations, and coal handling fleets across Jharsuguda and Belpahar.",
      badge: "Direct Highway Link",
      link: "/locations/jharsuguda",
    },
    {
      name: "Rourkela & Kalunga Steel Corridor",
      type: "30 km Industrial Range",
      desc: "Supplying Kalunga Industrial Estate and Rourkela steel mills with 4SP/4SH spiral hoses and fire-sleeve assemblies.",
      badge: "30-Min Dispatch",
      link: "/locations/rourkela",
    },
    {
      name: "Sundargarh District",
      type: "Full Mobile Coverage",
      desc: "24/7 emergency mobile dispatch covering Kansbahal, Kutra, Bargaon, and Sundargarh town with field technicians.",
      badge: "24/7 Field Van",
      link: "/locations/sundargarh",
    },
    {
      name: "Keonjhar & Barbil Mining Belt",
      type: "Iron Ore Corridor",
      desc: "Extreme-duty rock breaker, hydraulic shovel, and crusher lines engineered for abrasive mining operations.",
      badge: "Mining Fleet Support",
      link: "/locations/keonjhar",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. ENTERPRISE COMMAND-CENTER HERO */}
      <section className="relative min-h-[92vh] w-full flex flex-col justify-between pt-28 pb-10 lg:pt-32 lg:pb-12 bg-[#061326] overflow-hidden border-b border-white/10">
        {/* Background Image + Engineering Grid */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div style={{ y: heroY }} className="w-full h-[120%] -top-[10%] relative">
            <Image
              src="/hero.webp"
              alt="Heavy duty industrial hydraulic engineering workshop in Rajgangpur Odisha"
              fill
              sizes="100vw"
              quality={85}
              className="object-cover object-center opacity-100"
              priority
              fetchPriority="high"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#061326]/88 via-[#061326]/52 to-[#061326]/18 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/95 via-transparent to-[#061326]/35 z-10" />
          <div className="absolute inset-0 bg-engineering-grid z-10 pointer-events-none opacity-60" />
        </div>

        {/* Subtle Ambient Lighting */}
        <div className="absolute top-1/4 -left-32 w-[480px] h-[480px] bg-[#FF6A00]/12 rounded-full blur-[150px] pointer-events-none z-10" />
        <div className="absolute bottom-0 right-0 w-[520px] h-[520px] bg-[#0A2E6E]/20 rounded-full blur-[160px] pointer-events-none z-10" />

        <div className="container mx-auto px-6 relative z-20 my-auto py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* LEFT COLUMN: Value Proposition & Enterprise CTAs */}
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="lg:col-span-7">
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2.5 bg-white/[0.06] border border-white/15 px-4 py-1.5 rounded-full mb-7 backdrop-blur-md"
              >
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6A00] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6A00]" />
                </span>
                <span className="text-slate-200 font-mono font-semibold text-[11px] tracking-[0.14em] uppercase">
                  Tier-1 Fluid Power Partner · Rajgangpur · Jharsuguda · Rourkela
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-black leading-[1.04] tracking-tight mb-6 text-white"
              >
                PRECISION HYDRAULICS <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#FFA154] to-[#FF6A00]">
                  ENGINEERED FOR ZERO DOWNTIME.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg md:text-xl text-slate-300 mb-9 max-w-2xl leading-relaxed"
              >
                Custom multi-spiral hydraulic assemblies up to{" "}
                <strong className="text-white">6,000+ PSI</strong>, thermal fire-sleeve protection, and{" "}
                <strong className="text-white">24/7 plant breakdown engineering</strong>{" "}
                supporting Odisha&apos;s aluminium smelters, steel mills, captive power plants, and mining fleets.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-10">
                <Magnetic strength={0.22} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => openQuoteModal()}
                    className="w-full sm:w-auto bg-[#FF6A00] hover:bg-[#e65f00] text-white px-7 py-4 rounded-xl font-mono font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-[0_0_30px_rgba(255,106,0,0.35)] active:scale-95 cursor-pointer"
                  >
                    <FileText size={17} />
                    <span>Submit Enterprise RFQ</span>
                    <ArrowUpRight size={16} />
                  </button>
                </Magnetic>

                <Magnetic strength={0.22} className="w-full sm:w-auto">
                  <a
                    href="#hose-builder"
                    onClick={(e) => {
                      e.preventDefault();
                      window.history.pushState(null, "", "#hose-builder");
                      scrollToHashTarget("#hose-builder");
                    }}
                    className="w-full sm:w-auto bg-white/10 hover:bg-white/15 border border-white/20 text-white px-7 py-4 rounded-xl font-mono font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 backdrop-blur-md active:scale-95 cursor-pointer"
                  >
                    <Sliders size={16} className="text-[#FF6A00]" />
                    <span>Launch Spec Builder</span>
                  </a>
                </Magnetic>
              </motion.div>

              {/* Enterprise Metrics */}
              <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-7 border-t border-white/10">
                <div>
                  <div className="text-2xl sm:text-3xl font-black font-mono text-white">
                    <AnimatedCounter from={0} to={6} />+
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">
                    Years Industrial
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black font-mono text-[#FF6A00]">
                    <AnimatedCounter from={0} to={5000} />+
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">
                    Assemblies Crimped
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black font-mono text-white">
                    ±0.02<span className="text-base text-[#FF6A00]">mm</span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">
                    Crimp Tolerance
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">24/7</div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">
                    Plant Dispatch
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT COLUMN: Engineering & Telemetry HUD */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="glass-card-dark rounded-3xl p-6 sm:p-7 relative overflow-hidden">
                {/* HUD Header */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/30 flex items-center justify-center text-[#FF6A00]">
                      <Radio size={18} />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF6A00] font-bold block">
                        Operational Telemetry
                      </span>
                      <div className="font-bold text-sm text-white">
                        Rajgangpur Engineering Hub
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-[10px] font-bold text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ACTIVE
                  </span>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3.5">
                    <div className="font-mono text-[10px] text-slate-400 uppercase">Peak Working Rating</div>
                    <div className="font-mono font-bold text-xl text-white mt-1 tabular-nums">6,000+ PSI</div>
                    <div className="font-mono text-[10px] text-[#FF6A00]">420+ BAR · 4SP / 4SH / R15</div>
                  </div>
                  <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-3.5">
                    <div className="font-mono text-[10px] text-slate-400 uppercase">Workshop Turnaround</div>
                    <div className="font-mono font-bold text-xl text-white mt-1 tabular-nums">10–15 MIN</div>
                    <div className="font-mono text-[10px] text-emerald-400">While-You-Wait Precision</div>
                  </div>
                </div>

                {/* Standards & Dispatch Corridors */}
                <div className="space-y-2.5 text-xs font-mono border-t border-white/10 pt-4 mb-5">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Compliance Standards</span>
                    <span className="text-white font-semibold">ISO 18752 · DIN · SAE 100R</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Bore Stock Range</span>
                    <span className="text-white font-semibold">1/4&quot; (DN06) → 2&quot; (DN50)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">On-Shelf Terminations</span>
                    <span className="text-white font-semibold">BSP · JIC · ORFS · SAE 61/62</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400">Active Dispatch Belt</span>
                    <span className="text-[#FF6A00] font-bold">RGP · JSG · RKL · KJR</span>
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <ShieldCheck size={16} className="text-[#FF6A00] shrink-0" />
                    <span>GST &amp; Corporate PO Ready</span>
                  </div>
                  <a
                    href="mailto:info@bharathydraulics.site"
                    className="font-mono text-[11px] font-bold text-white hover:text-[#FF6A00] transition-colors flex items-center gap-1 shrink-0"
                  >
                    <Mail size={12} className="text-[#FF6A00]" />
                    <span>Direct Desk</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* OEM COMPATIBILITY MARQUEE STRIP */}
        <div className="relative z-20 border-t border-white/10 bg-black/25 backdrop-blur-sm py-3.5 mt-6 overflow-hidden">
          <div className="container mx-auto px-6 flex items-center gap-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF6A00] shrink-0 hidden sm:inline-block">
              OEM-Spec Assemblies Compatible With:
            </span>
            <div className="overflow-hidden flex-1 relative">
              <div className="flex gap-10 whitespace-nowrap animate-marquee font-mono text-xs font-bold tracking-widest text-slate-400">
                {[...OEM_BRANDS, ...OEM_BRANDS].map((brand, idx) => (
                  <span key={idx} className="inline-flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-[#FF6A00]" />
                    <span>{brand}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REGIONAL INDUSTRIAL CORRIDORS */}
      <section className="py-20 bg-white border-b border-slate-200/70">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <span className="text-[#FF6A00] font-mono font-bold text-xs uppercase tracking-widest mb-2 block">
              Strategic Odisha Footprint
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#061326] mb-4">
              Rajgangpur Hub &amp; Industrial Corridor Dispatch
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Anchored at our full-scale hydraulic engineering workshop in <strong>Rajgangpur</strong>, we support major smelting, power, steel, and mining corridors across western and northern Odisha.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageHubs.map((hub, idx) => (
              <div
                key={idx}
                className={`p-7 rounded-3xl border transition-all duration-300 relative flex flex-col justify-between group ${
                  idx === 0
                    ? "bg-[#061326] text-white border-transparent shadow-2xl"
                    : "bg-slate-50 text-[#061326] border-slate-200/80 hover:border-[#FF6A00]/50 hover:bg-white hover:shadow-xl"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-5">
                    <span
                      className={`font-mono text-[11px] font-bold px-3 py-1 rounded-full ${
                        idx === 0 ? "bg-[#FF6A00] text-white" : "bg-[#0A2E6E]/10 text-[#0A2E6E]"
                      }`}
                    >
                      {hub.badge}
                    </span>
                    <span className={`font-mono text-[11px] ${idx === 0 ? "text-slate-400" : "text-slate-500"}`}>
                      {hub.type}
                    </span>
                  </div>
                  <h3 className={`text-xl font-black mb-2.5 ${idx === 0 ? "text-white" : "text-[#061326]"}`}>
                    {hub.name}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-6 ${idx === 0 ? "text-slate-300" : "text-slate-600"}`}>
                    {hub.desc}
                  </p>
                </div>

                <Link
                  href={hub.link}
                  aria-label={`View capabilities for ${hub.name}`}
                  className={`font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 group-hover:translate-x-1 transition-transform ${
                    idx === 0 ? "text-[#FF6A00]" : "text-[#0A2E6E]"
                  }`}
                >
                  <span>Explore Corridor Coverage</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VISUAL PRODUCT STORYTELLING & INVENTORY */}
      <ProductShowcase />

      {/* 4. INTERACTIVE HYDRAULIC ASSEMBLY SPEC BUILDER */}
      <HoseConfigurator />

      {/* 4.5 FREE WEBSITE FEATURE SHOWCASE: DEDICATED HYDRAULIC PSI MEASUREMENT SUITE */}
      <section className="py-16 bg-gradient-to-r from-[#061326] via-[#0A2E6E] to-[#061326] text-white border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid opacity-50 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-white/[0.05] backdrop-blur-xl border border-white/15 rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                <Gauge size={14} />
                <span>Free Website Feature · No Sign-Up Required</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                Dedicated Hydraulic <span className="text-[#FF6A00]">PSI Measurement</span>{" "}
                &amp; Force Calculator
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Built free for plant maintenance engineers, shift supervisors, and fleet mechanics: convert <strong>PSI ↔ BAR ↔ MPa ↔ kg/cm²</strong>, measure cylinder tonnage &amp; required operating PSI, size hose bores by pump LPM, and verify 4:1 burst safety ratings.
              </p>
              <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#FF6A00]" /> Multi-Unit Converter
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#FF6A00]" /> Cylinder Tons ↔ PSI
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#FF6A00]" /> Pump LPM Bore Sizer
                </span>
              </div>
            </div>

            <div className="w-full lg:w-auto shrink-0 flex flex-col sm:flex-row gap-3">
              <Link
                href="/psi-calculator"
                className="min-h-[48px] bg-[#FF6A00] hover:bg-[#e65f00] text-white px-7 py-3.5 rounded-xl font-mono font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#FF6A00]/25 transition-all flex items-center justify-center gap-2.5"
              >
                <Gauge size={17} />
                <span>Open Free PSI Calculator</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ENTERPRISE PLANT & FLEET READINESS (BH-TAG, QA PROTOCOL, FAILURE DIAGNOSTICS) */}
      <EnterpriseAdvantage />

      {/* 6. BREAKDOWN & PLANT SOLUTIONS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-14 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#FF6A00] font-mono font-bold text-xs uppercase tracking-widest mb-2 block">
                Rapid Field &amp; Shop Turnaround
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-[#061326] mb-3">
                Emergency &amp; Plant Fluid Power Solutions
              </h2>
              <p className="text-slate-600 text-lg">
                From urgent blown excavator lines to heat-shielded steel-mill assemblies, we engineer immediate replacements built to last.
              </p>
            </div>
            <Link
              href="/services/hydraulic-hose-repair"
              className="bg-[#061326] hover:bg-[#0A2E6E] text-white px-6 py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2 shrink-0"
            >
              <span>Full Capabilities Directory</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickSolutions.map((item, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-3xl p-5 border border-slate-200/80 hover:bg-white hover:shadow-2xl hover:border-[#FF6A00]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="h-44 rounded-2xl overflow-hidden relative mb-5 border border-slate-200 bg-[#061326]">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      quality={75}
                      loading="eager"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-[#FF6A00] uppercase tracking-wider block mb-1.5">
                    {item.specs}
                  </span>
                  <h3 className="text-lg font-black text-[#061326] mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">{item.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => openQuoteModal("Emergency On-Site Breakdown Dispatch", `Inquiry: ${item.title}`)}
                  className="w-full bg-white border border-slate-200 hover:bg-[#FF6A00] hover:border-[#FF6A00] text-[#061326] hover:text-white py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Dispatch / Quote</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HORIZONTAL WORKSHOP SHOWCASE */}
      <HorizontalGallery />

      {/* 8. INDUSTRIES SERVED */}
      <section className="py-24 bg-[#061326] text-white relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-engineering-grid opacity-50 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mb-14">
            <span className="text-[#FF6A00] font-mono font-bold text-xs uppercase tracking-widest mb-2 block">
              Sector Expertise
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">
              Powering Odisha&apos;s Heavy Industrial Core
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <div
                key={i}
                className="bg-white/[0.04] border border-white/10 p-8 rounded-3xl hover:bg-white/[0.08] hover:border-[#FF6A00]/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FF6A00]/15 border border-[#FF6A00]/30 text-[#FF6A00] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ind.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2.5 group-hover:text-[#FF6A00] transition-colors">{ind.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{ind.desc}</p>
              </div>
            ))}

            <div className="bg-gradient-to-br from-[#FF6A00] to-[#e65f00] p-8 rounded-3xl flex flex-col justify-between shadow-xl">
              <div>
                <Layers size={28} className="text-white mb-5" />
                <h3 className="text-2xl font-black text-white mb-2">Custom Plant Requirements?</h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  Share your BOM, machine manual, or plant shutdown schedule for priority stocking and pricing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openQuoteModal("Plant AMC / Consignment Stock & Shutdown Kits")}
                className="mt-6 bg-[#061326] text-white py-3.5 px-5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white hover:text-[#061326] transition-colors cursor-pointer"
              >
                <span>Submit BOM / Inquiry</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-24 bg-white" id="faq">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-14">
            <span className="text-[#FF6A00] font-mono font-bold text-xs uppercase tracking-widest mb-2 block">
              Procurement &amp; Technical FAQ
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#061326]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  openFaqIndex === i
                    ? "border-[#061326] shadow-xl shadow-slate-900/5 bg-white"
                    : "border-slate-200 hover:border-slate-300 bg-slate-50/70"
                }`}
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left bg-transparent outline-none group cursor-pointer"
                >
                  <span
                    className={`font-bold text-base sm:text-lg pr-6 transition-colors ${
                      openFaqIndex === i ? "text-[#FF6A00]" : "text-[#061326] group-hover:text-[#0A2E6E]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`shrink-0 p-2 rounded-full transition-all duration-300 ${
                      openFaqIndex === i ? "bg-[#061326] text-white rotate-180" : "bg-white text-slate-400 shadow-xs"
                    }`}
                  >
                    {openFaqIndex === i ? <Minus size={16} strokeWidth={2.5} /> : <Plus size={16} strokeWidth={2.5} />}
                  </div>
                </button>

                <AnimatePresence>
                  {openFaqIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed text-sm sm:text-base border-t border-slate-100 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FACILITY LOCATION & MAP */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="container mx-auto px-6">
          <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 h-[400px] rounded-2xl overflow-hidden relative border border-slate-200">
              <iframe
                title="Bharat Hydraulics Workshop Rajgangpur Location"
                src="https://maps.google.com/maps?q=Bharat+Hydraulics,+Rajgangpur,+Odisha&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>

            <div className="space-y-6">
              <div>
                <span className="font-mono text-xs font-bold text-[#FF6A00] uppercase tracking-wider block mb-1">
                  Engineering Hub
                </span>
                <h2 className="text-2xl font-black text-[#061326]">Bharat Hydraulics Workshop</h2>
                <p className="text-slate-600 mt-2 text-sm leading-relaxed">
                  Industrial Estate, Rajgangpur<br />
                  Sundargarh District, Odisha – 770017
                </p>
              </div>

              <div className="space-y-2.5 text-sm text-slate-700 pt-4 border-t border-slate-100 font-mono">
                <div className="flex items-center gap-2 text-xs">
                  <Clock size={15} className="text-[#FF6A00]" />
                  <span>Mon – Sat: 8:30 AM – 7:00 PM</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#061326]">
                  <Mail size={15} className="text-[#FF6A00]" />
                  <a href="mailto:info@bharathydraulics.site" className="hover:text-[#FF6A00] transition-colors">
                    info@bharathydraulics.site
                  </a>
                </div>
              </div>

              <a
                href="https://maps.app.goo.gl/Z4Smp3f7pkFaxUY98?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#061326] hover:bg-[#FF6A00] text-white py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider text-center block transition-all shadow-md"
              >
                Open Facility in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 11. ENTERPRISE CLOSING BANNER */}
      <section className="py-20 bg-gradient-to-r from-[#FF6A00] to-[#FF8C33] text-white">
        <div className="container mx-auto px-6 text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-widest bg-black/15 px-4 py-1.5 rounded-full inline-block mb-4">
            24/7 Industrial Breakdown &amp; RFQ Desk
          </span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Ready to Eliminate Hydraulic Downtime?
          </h2>
          <p className="text-white/95 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Submit your hose specifications, shutdown BOM, or emergency site location for rapid dispatch across Odisha.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="bg-[#061326] hover:bg-black text-white px-9 py-4 rounded-xl font-mono font-bold text-sm uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2.5 cursor-pointer active:scale-95"
            >
              <FileText size={18} className="text-[#FF6A00]" />
              <span>Submit Enterprise RFQ</span>
            </button>
            <a
              href="mailto:info@bharathydraulics.site?subject=Enterprise%20Hydraulic%20RFQ%20-%20Bharat%20Hydraulics"
              className="bg-white hover:bg-slate-100 text-[#061326] px-9 py-4 rounded-xl font-mono font-bold text-sm uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2.5 active:scale-95"
            >
              <Mail size={18} className="text-[#0A2E6E]" />
              <span>Email Engineering Desk</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
