"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ArrowRight, ShieldCheck, Layers, Flame, Truck, Wrench } from "lucide-react";
import { openQuoteModal } from "./QuotePopup";
import { scrollToHashTarget } from "./SmoothScroll";

interface ProductStory {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  story: string;
  primaryImage: string;
  primaryCaption: string;
  secondaryImage: string;
  secondaryCaption: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  quoteCategory: string;
}

const PRODUCT_STORIES: ProductStory[] = [
  {
    id: "hoses",
    tabLabel: "Hydraulic Hoses",
    badge: "01 // FLUID CONVEYANCE",
    title: "R1, R2 & Multi-Spiral High-Pressure Assemblies",
    subtitle: "Engineered from 1-wire return lines up to 6-wire 6,450 PSI extreme-impulse spirals.",
    story:
      "Every hose assembly begins with certified synthetic rubber inner tubes, high-tensile steel wire reinforcement, and oil- and weather-resistant outer covers. Cut squarely on high-speed saws and crimped to ±0.02 mm tolerance, our assemblies handle violent pressure spikes without weeping or blow-offs.",
    primaryImage: "/Hose.webp",
    primaryCaption: "Crimped multi-spiral & braided assemblies with precision steel and brass ferrules",
    secondaryImage: "/otherpic2.webp",
    secondaryCaption: "Custom-length R1/R2 & 4SP coiled assemblies ready for immediate fitment",
    specs: [
      { label: "Standards", value: "ISO 18752 · DIN EN 853 / 856 · SAE 100R" },
      { label: "Pressure Range", value: "Up to 6,450 PSI (445 Bar)" },
      { label: "Bore Diameters", value: "1/4\" (DN06) to 2\" (DN50)" },
    ],
    highlights: [
      "1SN (R1) Single Wire Braid for return, steering & pilot circuits",
      "2SN (R2) Double Wire Braid for loaders, cranes & plant power packs",
      "4SP / 4SH / R15 Multi-Spiral for smelters, rock breakers & mining shovels",
    ],
    quoteCategory: "Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)",
  },
  {
    id: "fittings",
    tabLabel: "Fittings & Flanges",
    badge: "02 // ZERO-LEAK TERMINATIONS",
    title: "BSP, JIC, Metric DIN, ORFS & SAE Split Flanges",
    subtitle: "Over 500+ thread standards, swept elbows, swivels, and quick couplings on shelf.",
    story:
      "A hose is only as reliable as its end connection. Our Rajgangpur warehouse stocks precision-machined zinc-plated and stainless fittings across British, American, and German DIN specifications—eliminating mismatched threads, galling, and hydraulic oil seepage under thermal cycling.",
    primaryImage: "/hosecomponent.webp",
    primaryCaption: "Precision 90° elbows, swivels, BSP 60° cones, JIC 37° flares & DIN nuts",
    secondaryImage: "/otherpic3.webp",
    secondaryCaption: "Organized rack inventory across 1/4\" to 2\" fractional and metric dash sizes",
    specs: [
      { label: "Thread Standards", value: "BSP · JIC 37° · Metric DKOL/DKOS · ORFS" },
      { label: "Flange Classes", value: "SAE Code 61 (3,000 PSI) & Code 62 (6,000 PSI)" },
      { label: "Bend Profiles", value: "Straight (0°), 45°, 90° Swept & Live Swivels" },
    ],
    highlights: [
      "O-Ring Face Seal (ORFS) fittings for zero-weeping high-vibration lines",
      "Heavy 4-bolt SAE Code 61 / 62 split flange kits & O-rings",
      "Flat-face & poppet Quick Release Couplings (QRC) for attachments",
    ],
    quoteCategory: "Hydraulic Fittings, Flanges & Quick Couplings",
  },
  {
    id: "protection",
    tabLabel: "Thermal & Abrasion",
    badge: "03 // EXTREME ENVIRONMENT",
    title: "Smelter Fire Sleeves & Heavy Abrasion Guards",
    subtitle: "Built to survive molten metal splash, potline heat, and quarry rock impact.",
    story:
      "Standard rubber hoses fail prematurely near blast furnaces, aluminium potlines, and rocky quarry booms. We engineer protective outer barriers—from silicone-coated fiberglass Pyro-Jackets to heavy HDPE spiral wraps—that extend hose service life up to 3x in harsh Odisha plants.",
    primaryImage: "/otherpic.webp",
    primaryCaption: "Heavy clamped boom lines & abrasion-protected routing on earthmoving equipment",
    secondaryImage: "/Machinery.webp",
    secondaryCaption: "High-surge excavator & rock-breaker circuits operating in abrasive terrain",
    specs: [
      { label: "Pyro-Jacket Rating", value: "+260°C Continuous / +1,090°C Molten Splash" },
      { label: "Abrasion Shield", value: "HDPE Spiral Wrap & Spring Wire Armor" },
      { label: "Target Sectors", value: "Smelters · Rolling Mills · Open-Cast Mines" },
    ],
    highlights: [
      "Silicone-coated fiberglass fire sleeves for furnace & caster proximity",
      "Heavy HDPE spiral guards preventing chassis & boom rub wear",
      "Clamped hard-pipe-to-hose transition assemblies for excavators",
    ],
    quoteCategory: "Plant AMC / Consignment Stock & Shutdown Kits",
  },
  {
    id: "mobile",
    tabLabel: "Mobile Van & Fleet",
    badge: "04 // ON-SITE DISPATCH",
    title: "24/7 Mobile Crimping Van & Bulk Fleet Supply",
    subtitle: "We bring the crimping press, hose reels, and adapters directly to your plant or mine.",
    story:
      "Transporting a 50-ton excavator or waiting days for out-of-state spares burns Lakhs in downtime. Our mobile service van carries an on-board crimping unit, cutting saw, and ready fitting racks across Sundargarh, Jharsuguda, Rourkela, and Keonjhar.",
    primaryImage: "/car.webp",
    primaryCaption: "Mobile hydraulic workshop van stocked with on-board crimper & hose reels",
    secondaryImage: "/truck.webp",
    secondaryCaption: "Supporting mining haulage dumpers, tippers, and heavy plant fleets",
    specs: [
      { label: "In-Shop Turnaround", value: "10–15 Minutes While-You-Wait" },
      { label: "Mobile Coverage", value: "Rajgangpur · Sundargarh · Rourkela · Jharsuguda" },
      { label: "OEM Compatibility", value: "CAT · Komatsu · Tata Hitachi · JCB · Volvo" },
    ],
    highlights: [
      "On-site hose measurement, crimping & pressure diagnostic checks",
      "Mining tipper hoist lines, drill rig motors & crane boom assemblies",
      "BH-TAG™ stamped collars for instant 1:1 future reorder",
    ],
    quoteCategory: "Emergency On-Site Breakdown Dispatch",
  },
];

const CORE_HOSE_CARDS = [
  {
    tier: "Single Wire Braid",
    code: "1SN / SAE 100R1AT",
    title: "R1 Hydraulic Hoses",
    img: "/otherpic2.webp",
    pressure: "Up to 3,260 PSI (225 Bar)",
    sizes: "1/4\" to 2\"",
    desc: "High-flexibility medium-pressure hydraulic lines engineered for return circuits, pilot valves, lubrication lines, and tractor equipment.",
    dark: false,
  },
  {
    tier: "Double Wire Braid",
    code: "2SN / SAE 100R2AT",
    title: "R2 Hydraulic Hoses",
    img: "/Hose.webp",
    pressure: "Up to 5,800 PSI (400 Bar)",
    sizes: "1/4\" to 2\"",
    desc: "Heavy-duty double high-tensile wire braids built for continuous industrial pressure cycles on cranes, loaders, and plant hydraulics.",
    dark: true,
  },
  {
    tier: "4-Wire & 6-Wire Spiral",
    code: "4SP / 4SH / R15",
    title: "Multi-Spiral Hoses",
    img: "/Workingmachine.webp",
    pressure: "Up to 6,450 PSI (445 Bar)",
    sizes: "3/8\" to 2\"",
    desc: "Severe-duty interlock spiral assemblies designed for violent impulse shock in smelters, steel rolling mills, and mining excavators.",
    dark: false,
  },
];

export default function ProductShowcase() {
  const [activeTabId, setActiveTabId] = useState<string>("hoses");
  const activeStory = PRODUCT_STORIES.find((p) => p.id === activeTabId) || PRODUCT_STORIES[0];

  const getTabIcon = (id: string) => {
    switch (id) {
      case "hoses":
        return Layers;
      case "fittings":
        return Wrench;
      case "protection":
        return Flame;
      default:
        return Truck;
    }
  };

  return (
    <section id="products" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200/70 scroll-mt-20 overflow-x-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="text-[#FF6A00] font-mono font-bold text-xs uppercase tracking-widest mb-2 block">
              Visual Product Catalog &amp; In-Stock Inventory
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#061326] mb-3">
              Engineered Products You Can Inspect Before You Order
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Explore our ready-to-crimp hydraulic hoses, precision fittings, smelter thermal sleeves, and mobile field hardware stocked in Rajgangpur.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal(activeStory.quoteCategory)}
            className="bg-[#061326] hover:bg-[#0A2E6E] text-white px-6 py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 shrink-0 cursor-pointer transition-all self-start lg:self-auto"
          >
            <CheckCircle2 size={15} className="text-[#FF6A00]" />
            <span>Request Stock Price List</span>
          </button>
        </div>

        {/* Interactive Product Storytelling Switcher */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden mb-16">
          {/* Top Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200 bg-slate-50/70">
            {PRODUCT_STORIES.map((story) => {
              const Icon = getTabIcon(story.id);
              const selected = story.id === activeTabId;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveTabId(story.id)}
                  className={`p-4 sm:p-5 text-left transition-all flex items-center gap-3 border-b-2 cursor-pointer ${
                    selected
                      ? "bg-white border-[#FF6A00] text-[#061326]"
                      : "border-transparent text-slate-500 hover:text-[#061326] hover:bg-white/60"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      selected ? "bg-[#FF6A00] text-white shadow-sm" : "bg-slate-200/70 text-slate-600"
                    }`}
                  >
                    <Icon size={17} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {story.badge.split("//")[0].trim()}
                    </div>
                    <div className="font-bold text-xs sm:text-sm leading-tight">{story.tabLabel}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Story Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
            {/* Left Visual Story Photos */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-12 relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#061326] border border-slate-200 shadow-md group">
                <Image
                  src={activeStory.primaryImage}
                  alt={activeStory.title}
                  fill
                  loading="eager"
                  quality={80}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061326] via-[#061326]/70 to-transparent p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF6A00] block mb-1">
                    Primary Hardware View
                  </span>
                  <p className="text-xs sm:text-sm text-white font-medium">
                    {activeStory.primaryCaption}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-12 relative h-48 sm:h-56 rounded-2xl overflow-hidden bg-[#061326] border border-slate-200 shadow-sm group flex items-end">
                <Image
                  src={activeStory.secondaryImage}
                  alt={activeStory.secondaryCaption}
                  fill
                  loading="eager"
                  quality={80}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="relative z-10 w-full bg-gradient-to-t from-[#061326] via-[#061326]/75 to-transparent p-4 sm:p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-400 block mb-0.5">
                    Field &amp; Stock Context
                  </span>
                  <p className="text-xs text-slate-200 font-medium">{activeStory.secondaryCaption}</p>
                </div>
              </div>
            </div>

            {/* Right Technical Story Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] mb-2">
                  <ShieldCheck size={14} />
                  <span>{activeStory.badge}</span>
                </span>
                <h3 className="text-2xl sm:text-4xl font-black text-[#061326] leading-tight mb-2">
                  {activeStory.title}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-[#0A2E6E] mb-4">
                  {activeStory.subtitle}
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeStory.story}
                </p>
              </div>

              {/* Spec Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeStory.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-3.5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      {spec.label}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#061326] mt-1 block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Key Highlights */}
              <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                {activeStory.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 size={16} className="text-[#FF6A00] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      activeStory.quoteCategory,
                      `Product inquiry: ${activeStory.title}`
                    )
                  }
                  className="bg-[#FF6A00] hover:bg-[#e65f00] text-white px-6 py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#FF6A00]/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Quote {activeStory.tabLabel}</span>
                  <ArrowRight size={14} />
                </button>
                <a
                  href="#hose-builder"
                  onClick={(e) => {
                    e.preventDefault();
                    window.history.pushState(null, "", "#hose-builder");
                    scrollToHashTarget("#hose-builder");
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-[#061326] px-6 py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Configure Custom Spec</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Swipe Hint for Core Hose Cards */}
        <div className="flex items-center justify-between md:hidden mb-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Hose Pressure Series
          </span>
          <span className="font-mono text-[11px] font-bold text-[#FF6A00]">
            Swipe cards →
          </span>
        </div>

        {/* Visual Hose Series Comparison Cards (Swipeable Snap Carousel on Mobile, 3-Col Grid on Desktop) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-6 px-6 pb-4 md:grid md:grid-cols-3 md:gap-8 md:mx-0 md:px-0 md:pb-0 mb-12 md:mb-14">
          {CORE_HOSE_CARDS.map((card) => (
            <div
              key={card.title}
              className={`min-w-[84vw] sm:min-w-[66vw] md:min-w-0 snap-center shrink-0 rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between group ${
                card.dark
                  ? "bg-[#061326] border-white/10 text-white shadow-2xl"
                  : "bg-white border-slate-200 text-[#061326] hover:border-[#FF6A00]/40 hover:shadow-xl"
              }`}
            >
              <div>
                {/* Top Product Image */}
                <div className="relative h-52 w-full bg-[#061326] overflow-hidden">
                  <Image
                    src={card.img}
                    alt={`${card.title} - ${card.code}`}
                    fill
                    loading="eager"
                    quality={80}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase px-3 py-1 rounded-full ${
                        card.dark
                          ? "bg-[#FF6A00] text-white"
                          : "bg-white/95 text-[#061326] shadow-sm"
                      }`}
                    >
                      {card.tier}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 font-mono text-xs font-bold text-white/90">
                    {card.code}
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-7 pb-4">
                  <h3 className={`text-2xl font-black mb-2 ${card.dark ? "text-white" : "text-[#061326]"}`}>
                    {card.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-6 ${card.dark ? "text-slate-300" : "text-slate-600"}`}>
                    {card.desc}
                  </p>
                </div>
              </div>

              <div className="px-7 pb-7">
                <div
                  className={`pt-4 border-t space-y-2 text-xs font-mono mb-5 ${
                    card.dark ? "border-white/15" : "border-slate-100"
                  }`}
                >
                  <div className="flex justify-between">
                    <span className={card.dark ? "text-slate-400" : "text-slate-500"}>
                      Max Working Pressure:
                    </span>
                    <span className={`font-bold ${card.dark ? "text-white" : "text-[#061326]"}`}>
                      {card.pressure}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className={card.dark ? "text-slate-400" : "text-slate-500"}>
                      Bore Stock:
                    </span>
                    <span className="text-[#FF6A00] font-bold">{card.sizes}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      "Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)",
                      `Quote request for ${card.title} (${card.code})`
                    )
                  }
                  className={`w-full min-h-[44px] py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    card.dark
                      ? "bg-[#FF6A00] hover:bg-[#e65f00] text-white"
                      : "bg-slate-100 hover:bg-[#061326] text-[#061326] hover:text-white"
                  }`}
                >
                  <span>Request {card.title.split(" ")[0]} Quote</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Full Bore Diameter & Termination Matrix */}
        <div className="bg-[#061326] rounded-3xl p-8 md:p-10 text-white shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[#FF6A00] font-mono font-bold text-xs uppercase tracking-widest mb-1 block">
                Full Bore Coverage
              </span>
              <h3 className="text-2xl font-black">Standard &amp; Heavy Metric Diameters Ready to Crimp</h3>
            </div>
            <button
              type="button"
              onClick={() => openQuoteModal("Hydraulic Fittings, Flanges & Quick Couplings")}
              className="min-h-[44px] bg-[#FF6A00] hover:bg-[#e65f00] text-white px-5 py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <CheckCircle2 size={14} /> Check Bulk Availability
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-center mb-8">
            {[
              { size: "1/4\"", dn: "DN06", desc: "Pilot / Gauges" },
              { size: "3/8\"", dn: "DN10", desc: "Steering / Valve" },
              { size: "1/2\"", dn: "DN12", desc: "Boom & Arm" },
              { size: "5/8\"", dn: "DN16", desc: "High Flow Aux" },
              { size: "3/4\"", dn: "DN20", desc: "Excavator Main" },
              { size: "1\"", dn: "DN25", desc: "Heavy Return/Feed" },
              { size: "1-1/4\"", dn: "DN32", desc: "High Volume Line" },
              { size: "1-1/2\" – 2\"", dn: "DN38–50", desc: "Suction & Mills" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/[0.06] border border-white/10 rounded-2xl p-3.5 hover:bg-[#FF6A00] hover:border-[#FF6A00] transition-colors group"
              >
                <div className="text-xl font-black font-mono text-white">{item.size}</div>
                <div className="text-[11px] font-mono font-bold text-[#FF6A00] group-hover:text-white">
                  {item.dn}
                </div>
                <div className="text-[10px] text-slate-400 mt-1 group-hover:text-white/90">{item.desc}</div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap gap-2.5 items-center">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mr-2">
              Terminations In Stock:
            </span>
            {[
              "BSP (60° Cone)",
              "JIC (37° Flare)",
              "Metric DIN (DKOL / DKOS)",
              "ORFS (O-Ring Face Seal)",
              "SAE Code 61 / 62 Flanges",
              "Quick Release Couplings (QRC)",
            ].map((std) => (
              <span
                key={std}
                className="bg-white/10 border border-white/10 px-3 py-1 rounded-lg font-mono text-xs text-slate-200"
              >
                {std}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
