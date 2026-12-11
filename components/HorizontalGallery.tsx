"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Maximize2, X, ArrowRight, ShieldCheck } from "lucide-react";
import { openQuoteModal } from "./QuotePopup";

interface FacilityItem {
  id: number;
  url: string;
  tag: string;
  title: string;
  spec: string;
  desc: string;
  span?: string;
}

const FACILITY_ITEMS: FacilityItem[] = [
  {
    id: 1,
    url: "/realpic.webp",
    tag: "01 // RAJGANGPUR HUB",
    title: "High-Tonnage Crimping & Assembly Bay",
    spec: "Capacity: 1/4\" to 2\" 6-Spiral · ±0.02 mm Tolerance",
    desc: "Central workshop in Industrial Estate, Rajgangpur equipped with heavy-duty radial crimping presses and digital micrometer calibration.",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    url: "/Workingmachine.webp",
    tag: "02 // CALIBRATED PRESS",
    title: "Precision Skiving & Interlock Seating",
    spec: "DIN EN 856 4SP / 4SH Interlock Standard",
    desc: "Internal and external skiving ensures metal-to-wire ferrule bite designed for high-impulse excavators and steel rolling mills.",
    span: "",
  },
  {
    id: 3,
    url: "/warehouse.webp",
    tag: "03 // INVENTORY",
    title: "Bulk Hose Reels & Ready End Fittings",
    spec: "500+ Adapter Variants · Continuous Stock",
    desc: "Extensive warehouse stock of R1, R2, 4SP, 4SH, and R15 reels with matching BSP, JIC, Metric DIN, ORFS, and SAE flanges.",
    span: "",
  },
  {
    id: 4,
    url: "/realpic2.webp",
    tag: "04 // FIELD & SHOP",
    title: "Live Operations & Rapid Turnaround",
    spec: "10–15 Min In-Shop · 24/7 Corridor Dispatch",
    desc: "Dedicated technicians measuring, cutting, flushing, and tagging custom assemblies for smelters, crushers, and mining fleets.",
    span: "",
  },
  {
    id: 5,
    url: "/hosecomponent.webp",
    tag: "05 // TERMINATIONS",
    title: "SAE Code 61/62 Flanges & QRC",
    spec: "3,000 & 6,000 PSI Split Flanges · Swivels",
    desc: "Zero-leakage O-Ring Face Seal (ORFS), 60° BSP cones, 37° JIC flares, and dry-break quick release couplings ready on shelf.",
    span: "",
  },
];

export default function HorizontalGallery() {
  const [activeItem, setActiveItem] = useState<FacilityItem | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-slate-50 border-y border-slate-200/70 scroll-mt-20 overflow-x-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-[#FF6A00] font-mono font-bold tracking-widest uppercase text-xs mb-2 block">
              Workshop Infrastructure &amp; Stock
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#061326] tracking-tight">
              Inside Our Rajgangpur Facility
            </h2>
            <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">
              Real machinery, calibrated presses, and deep on-shelf inventory—built to fulfill urgent plant breakdowns and bulk corporate orders on the spot.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 font-mono text-xs text-slate-600 shadow-xs shrink-0 self-start lg:self-auto">
            <Maximize2 size={13} className="text-[#FF6A00]" />
            <span>Click any photo to inspect specs</span>
          </div>
        </div>

        {/* Mobile Swipe Indicator */}
        <div className="flex items-center justify-between md:hidden mb-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Tap photo for specs
          </span>
          <span className="font-mono text-[11px] font-bold text-[#FF6A00]">
            Swipe photos →
          </span>
        </div>

        {/* Mobile Touch-Swipeable Snap Carousel -> Desktop Responsive Bento Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-6 px-6 pb-4 md:grid md:grid-cols-4 md:auto-rows-[260px] md:gap-5 md:mx-0 md:px-0 md:pb-0">
          {FACILITY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className={`min-w-[82vw] sm:min-w-[64vw] md:min-w-0 h-[270px] md:h-auto snap-center shrink-0 group relative rounded-3xl overflow-hidden bg-[#061326] border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 text-left cursor-pointer ${
                item.span || ""
              }`}
            >
              <Image
                src={item.url}
                alt={`${item.title} - Bharat Hydraulics Rajgangpur, Odisha`}
                fill
                loading="eager"
                quality={80}
                sizes={item.span ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061326] via-[#061326]/30 to-transparent" />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:bg-[#FF6A00] group-hover:border-[#FF6A00] transition-all">
                <Maximize2 size={14} />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="font-mono text-[10px] font-bold tracking-widest text-[#FF6A00] block mb-1">
                  {item.tag}
                </span>
                <h3
                  className={`font-bold text-white tracking-tight leading-snug ${
                    item.span ? "text-2xl md:text-3xl" : "text-lg"
                  }`}
                >
                  {item.title}
                </h3>
                {item.span && (
                  <p className="text-slate-300 text-xs sm:text-sm mt-2 max-w-lg line-clamp-2">
                    {item.desc}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Inspector */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-[2000] bg-[#061326]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-12"
            >
              <div className="md:col-span-7 relative h-72 md:h-[440px] bg-[#061326]">
                <Image
                  src={activeItem.url}
                  alt={activeItem.title}
                  fill
                  loading="eager"
                  quality={80}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between relative">
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-[#061326] hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Close inspector"
                >
                  <X size={20} />
                </button>

                <div className="space-y-4 pr-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] block">
                    {activeItem.tag}
                  </span>
                  <h3 className="text-2xl font-black text-[#061326] leading-tight">
                    {activeItem.title}
                  </h3>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 font-mono text-[11px] font-semibold text-[#061326]">
                    <ShieldCheck size={14} className="text-[#FF6A00] shrink-0" />
                    <span>{activeItem.spec}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{activeItem.desc}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeItem.title;
                      const spec = activeItem.spec;
                      setActiveItem(null);
                      openQuoteModal(
                        "Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)",
                        `Inquiry regarding: ${title} (${spec})`
                      );
                    }}
                    className="w-full bg-[#FF6A00] hover:bg-[#e65f00] text-white py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                  >
                    <span>Request Quote for This Capability</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
