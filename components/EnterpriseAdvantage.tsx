"use client";

import React, { useState } from "react";
import {
  Tag,
  ShieldCheck,
  Microscope,
  Wrench,
  FileCheck2,
  ArrowRight,
  Flame,
  AlertTriangle,
  RefreshCw,
  Layers,
} from "lucide-react";
import { openQuoteModal } from "./QuotePopup";

const DIAGNOSTICS = [
  {
    id: "abrasion",
    title: "External Cover Abrasion",
    symptom: "Steel wire reinforcement exposed due to chassis or adjacent hose friction.",
    rootCause: "Unclamped routing against sharp structural steel or high-vibration stone-crusher frames.",
    fix: "Install HDPE Spiral Abrasion Guard or abrasion-resistant UHMW outer sleeve with proper clamp spacing.",
    icon: ShieldCheck,
  },
  {
    id: "thermal",
    title: "Thermal Cracking & Hardening",
    symptom: "Outer rubber brittle, charred, or cracked near furnaces, potlines, or exhaust manifolds.",
    rootCause: "Continuous radiant heat exceeding standard +100°C synthetic nitrile hose thresholds.",
    fix: "Upgrade to High-Temp inner tube + Pyro-Jacket Silicone Fire Sleeve (rated up to +260°C continuous).",
    icon: Flame,
  },
  {
    id: "impulse",
    title: "Impulse Blowout Near Ferrule",
    symptom: "Hose bursts within 50–150 mm of the crimped socket under peak pressure shock.",
    rootCause: "Under-rated 2-wire braid used on high-surge circuits or improper ferrule crimp diameter.",
    fix: "Upgrade to EN 856 4SP / 4SH interlock spiral hose with ±0.02 mm micrometer-verified crimp.",
    icon: AlertTriangle,
  },
  {
    id: "torsion",
    title: "Torsional Twist Failure",
    symptom: "Spiral wire layers separate prematurely when cylinder extends or boom articulates.",
    rootCause: "Hose twisted during installation or routed across a moving pivot without swivel relief.",
    fix: "Eliminate twist using 45°/90° swept bends, live swivel adapters, and neutral-axis layline alignment.",
    icon: RefreshCw,
  },
];

const QA_STEPS = [
  {
    step: "01",
    title: "Precision Square Cut",
    desc: "High-speed circular cutting saw produces burr-free 90° ends with zero wire distortion.",
  },
  {
    step: "02",
    title: "Internal / External Skive",
    desc: "Calibrated skiving for 4SP/4SH interlocks ensures metal-to-wire bite under surge loads.",
  },
  {
    step: "03",
    title: "±0.02 mm Crimp Audit",
    desc: "Every finished ferrule is measured post-crimp with digital micrometers against OEM tables.",
  },
  {
    step: "04",
    title: "Clean Flush & End-Cap",
    desc: "Internal projectile/air flushing removes rubber particles, followed by sealed dust caps.",
  },
];

export default function EnterpriseAdvantage() {
  const [activeDiag, setActiveDiag] = useState(DIAGNOSTICS[0].id);
  const currentDiag = DIAGNOSTICS.find((d) => d.id === activeDiag) || DIAGNOSTICS[0];

  return (
    <section id="enterprise" className="py-24 bg-white border-b border-slate-200/70 bg-engineering-grid-light scroll-mt-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF6A00] block mb-2">
              Enterprise Plant &amp; Fleet Readiness
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#061326] leading-tight">
              Built for Tier-1 Plants, Smelters &amp; Mining Operations
            </h2>
            <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">
              Large industrial operations cannot afford trial-and-error repairs or unverified rubber. We combine traceable asset tagging, micrometer-verified quality control, and GST-compliant B2B procurement.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal("Plant AMC / Consignment Stock & Shutdown Kits")}
            className="bg-[#061326] hover:bg-[#0A2E6E] text-white px-6 py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 shrink-0 cursor-pointer transition-all"
          >
            <FileCheck2 size={15} className="text-[#FF6A00]" />
            <span>Request Plant AMC Proposal</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Top Row: BH-TAG System + Plant Procurement Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* BH-TAG Asset Identification Card */}
          <div className="lg:col-span-7 bg-[#061326] text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-2xl border border-white/10">
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#FF6A00]/15 rounded-full blur-[110px] pointer-events-none" />

            <div className="relative z-10 flex flex-col justify-between h-full gap-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6A00]/15 border border-[#FF6A00]/30 font-mono text-[11px] font-bold text-[#FF6A00] uppercase tracking-wider mb-4">
                  <Tag size={13} />
                  <span>BH-TAG™ Hose Lifecycle Tracking</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
                  60-Second Exact 1:1 Replacement Without Disassembly
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Every enterprise assembly fabricated at Bharat Hydraulics can be fitted with a permanent stamped identification collar. When a line wears out months later, your shift engineer simply quotes the BH-TAG code—we fabricate an identical replacement before your machine even stops.
                </p>
              </div>

              {/* Realistic Metal Tag Visual Mockup */}
              <div className="bg-gradient-to-r from-slate-800/90 via-slate-700/80 to-slate-800/90 border border-white/20 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-inner">
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-[#061326] border-2 border-slate-400 shrink-0" />
                  <div className="font-mono">
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest">
                      BHARAT HYDRAULICS · ASSET ID
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-white tracking-wider">
                      BH-RGP-4SP-20-0842
                    </div>
                    <div className="text-[11px] text-[#FF6A00] mt-0.5">
                      3/4&quot; 4SP · 350 BAR · SAE 62 FLANGE · PYRO-SLEEVE
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      "BH-TAG Asset Tagging & Hose Audit",
                      "Interested in BH-TAG™ lifecycle tagging & hose audit for our plant machinery."
                    )
                  }
                  className="bg-white text-[#061326] hover:bg-[#FF6A00] hover:text-white px-4 py-2.5 rounded-xl font-mono font-bold text-[11px] uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                >
                  Enroll Plant Fleet →
                </button>
              </div>
            </div>
          </div>

          {/* Enterprise Procurement & Shutdown Support Card */}
          <div className="lg:col-span-5 bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 flex flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A2E6E]/10 text-[#0A2E6E] font-mono text-[11px] font-bold uppercase tracking-wider mb-4">
                <Layers size={13} />
                <span>Corporate &amp; Plant Logistics</span>
              </div>
              <h3 className="text-2xl font-black text-[#061326] mb-3">
                Zero-Friction Vendor Onboarding
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Structured for heavy industry procurement departments, captive power plants, aluminium smelters, and mining EPC contractors across Odisha.
              </p>

              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] mt-2 shrink-0" />
                  <span><strong>GST-Compliant Billing &amp; PO Support:</strong> Clean HSN-coded invoicing and scheduled delivery challans.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] mt-2 shrink-0" />
                  <span><strong>Pre-Staged Shutdown Kits:</strong> Ready-to-install assembly bundles staged prior to planned plant overhauls.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] mt-2 shrink-0" />
                  <span><strong>24/7 Corridor Dispatch:</strong> Direct highway coverage to Jharsuguda, Rourkela, Sundargarh &amp; Keonjhar.</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-500">
              <span>RAJGANGPUR HUB → JHARSUGUDA / RKL</span>
              <span className="text-[#061326] font-bold shrink-0">24/7 STANDBY</span>
            </div>
          </div>
        </div>

        {/* Middle Row: 4-Step Quality Protocol */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 mb-12 border border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/30 flex items-center justify-center text-[#FF6A00]">
                <Microscope size={20} />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF6A00] block">
                  Zero-Contamination Protocol
                </span>
                <h3 className="text-xl font-bold text-white">4-Stage Workshop Quality Assurance</h3>
              </div>
            </div>
            <span className="font-mono text-xs text-slate-400">TOLERANCE: ±0.02 MM VERIFIED</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QA_STEPS.map((item) => (
              <div key={item.step} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
                <div className="font-mono text-xs font-bold text-[#FF6A00] mb-2">STAGE {item.step}</div>
                <h4 className="text-base font-bold text-white mb-2">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Interactive Failure Root-Cause Diagnostic */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF6A00] flex items-center gap-1.5 mb-1">
                <Wrench size={13} /> Root-Cause Failure Engineering
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#061326]">
                We Don&apos;t Just Replace Hoses — We Prevent Repeat Failures
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500">Select a failure mode to inspect fix</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-2 px-2 lg:mx-0 lg:px-0">
              {DIAGNOSTICS.map((diag) => {
                const selected = diag.id === activeDiag;
                return (
                  <button
                    key={diag.id}
                    type="button"
                    onClick={() => setActiveDiag(diag.id)}
                    className={`min-w-[230px] sm:min-w-[250px] lg:min-w-0 min-h-[56px] p-3.5 sm:p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 cursor-pointer shrink-0 ${
                      selected
                        ? "bg-[#061326] text-white border-[#061326] shadow-lg"
                        : "bg-white text-[#061326] border-slate-200 hover:border-[#FF6A00]/50"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        selected ? "bg-[#FF6A00] text-white" : "bg-slate-100 text-[#0A2E6E]"
                      }`}
                    >
                      <diag.icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-xs sm:text-sm whitespace-nowrap lg:whitespace-normal">{diag.title}</div>
                      <div className={`text-[11px] sm:text-xs mt-0.5 line-clamp-1 ${selected ? "text-slate-300" : "text-slate-500"}`}>
                        {diag.symptom}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#FF6A00]/10 text-[#FF6A00] flex items-center justify-center">
                      <currentDiag.icon size={22} />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 block">
                        Failure Mode Analysis
                      </span>
                      <h4 className="text-xl font-black text-[#061326]">{currentDiag.title}</h4>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Field Symptom
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{currentDiag.symptom}</p>
                </div>

                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-600 block mb-1">
                    Engineering Root Cause
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{currentDiag.rootCause}</p>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                    Bharat Hydraulics Engineered Solution
                  </span>
                  <p className="text-sm font-semibold text-emerald-950 leading-relaxed">{currentDiag.fix}</p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-500">Experiencing recurring blowouts on site?</span>
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      "Emergency On-Site Breakdown Dispatch",
                      `Recurring issue: ${currentDiag.title}. Requesting engineering root-cause review.`
                    )
                  }
                  className="text-xs font-mono font-bold text-[#FF6A00] hover:text-[#061326] flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Request On-Site Audit</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
