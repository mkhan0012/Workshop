"use client";

import React, { useState, useMemo } from "react";
import { Sliders, CheckCircle2, ArrowRight, Gauge, Shield, Flame, Copy, Check } from "lucide-react";
import { openQuoteModal } from "./QuotePopup";

interface BoreSpec {
  size: string;
  dash: string;
  dn: string;
  bar: number;
  psi: number;
  bendRadiusMm: number;
}

interface HoseSeries {
  id: string;
  code: string;
  name: string;
  standard: string;
  layers: string;
  summary: string;
  bores: BoreSpec[];
}

const HOSE_SERIES: HoseSeries[] = [
  {
    id: "1sn",
    code: "R1 / 1SN",
    name: "Single Wire Braid",
    standard: "EN 853 1SN / SAE 100R1AT",
    layers: "1 High-Tensile Steel Wire Braid",
    summary: "Return lines, pilot circuits, lubrication & medium-pressure plant lines.",
    bores: [
      { size: "1/4\"", dash: "-04", dn: "DN06", bar: 225, psi: 3260, bendRadiusMm: 100 },
      { size: "3/8\"", dash: "-06", dn: "DN10", bar: 180, psi: 2610, bendRadiusMm: 130 },
      { size: "1/2\"", dash: "-08", dn: "DN12", bar: 160, psi: 2320, bendRadiusMm: 180 },
      { size: "3/4\"", dash: "-12", dn: "DN20", bar: 105, psi: 1525, bendRadiusMm: 240 },
      { size: "1\"", dash: "-16", dn: "DN25", bar: 88, psi: 1275, bendRadiusMm: 300 },
      { size: "1-1/4\"", dash: "-20", dn: "DN32", bar: 63, psi: 915, bendRadiusMm: 420 },
      { size: "1-1/2\"", dash: "-24", dn: "DN38", bar: 50, psi: 725, bendRadiusMm: 500 },
      { size: "2\"", dash: "-32", dn: "DN50", bar: 40, psi: 580, bendRadiusMm: 630 },
    ],
  },
  {
    id: "2sn",
    code: "R2 / 2SN",
    name: "Double Wire Braid",
    standard: "EN 853 2SN / SAE 100R2AT",
    layers: "2 High-Tensile Steel Wire Braids",
    summary: "Standard heavy-duty workhorse for cranes, loaders, backhoes & plant hydraulics.",
    bores: [
      { size: "1/4\"", dash: "-04", dn: "DN06", bar: 400, psi: 5800, bendRadiusMm: 100 },
      { size: "3/8\"", dash: "-06", dn: "DN10", bar: 330, psi: 4785, bendRadiusMm: 130 },
      { size: "1/2\"", dash: "-08", dn: "DN12", bar: 275, psi: 3990, bendRadiusMm: 180 },
      { size: "3/4\"", dash: "-12", dn: "DN20", bar: 215, psi: 3120, bendRadiusMm: 240 },
      { size: "1\"", dash: "-16", dn: "DN25", bar: 165, psi: 2395, bendRadiusMm: 300 },
      { size: "1-1/4\"", dash: "-20", dn: "DN32", bar: 125, psi: 1815, bendRadiusMm: 420 },
      { size: "1-1/2\"", dash: "-24", dn: "DN38", bar: 90, psi: 1305, bendRadiusMm: 500 },
      { size: "2\"", dash: "-32", dn: "DN50", bar: 80, psi: 1160, bendRadiusMm: 630 },
    ],
  },
  {
    id: "4sp",
    code: "4SP SPIRAL",
    name: "4-Wire High Impulse",
    standard: "EN 856 4SP / ISO 18752",
    layers: "4 Alternating Spiraled Steel Layers",
    summary: "Engineered for high-impulse excavators, smelter presses, and continuous casters.",
    bores: [
      { size: "3/8\"", dash: "-06", dn: "DN10", bar: 445, psi: 6450, bendRadiusMm: 180 },
      { size: "1/2\"", dash: "-08", dn: "DN12", bar: 415, psi: 6020, bendRadiusMm: 230 },
      { size: "3/4\"", dash: "-12", dn: "DN20", bar: 350, psi: 5075, bendRadiusMm: 300 },
      { size: "1\"", dash: "-16", dn: "DN25", bar: 280, psi: 4060, bendRadiusMm: 340 },
      { size: "1-1/4\"", dash: "-20", dn: "DN32", bar: 210, psi: 3045, bendRadiusMm: 460 },
      { size: "1-1/2\"", dash: "-24", dn: "DN38", bar: 185, psi: 2680, bendRadiusMm: 560 },
      { size: "2\"", dash: "-32", dn: "DN50", bar: 165, psi: 2395, bendRadiusMm: 660 },
    ],
  },
  {
    id: "4sh",
    code: "4SH / R15",
    name: "Extreme Heavy Spiral",
    standard: "EN 856 4SH / SAE 100R15",
    layers: "4–6 Ultra-High-Tensile Steel Spirals",
    summary: "Maximum surge resilience for mining shovels, rock breakers & steel mill rams.",
    bores: [
      { size: "3/4\"", dash: "-12", dn: "DN20", bar: 420, psi: 6090, bendRadiusMm: 280 },
      { size: "1\"", dash: "-16", dn: "DN25", bar: 380, psi: 5510, bendRadiusMm: 340 },
      { size: "1-1/4\"", dash: "-20", dn: "DN32", bar: 325, psi: 4715, bendRadiusMm: 460 },
      { size: "1-1/2\"", dash: "-24", dn: "DN38", bar: 290, psi: 4205, bendRadiusMm: 560 },
      { size: "2\"", dash: "-32", dn: "DN50", bar: 250, psi: 3625, bendRadiusMm: 700 },
    ],
  },
];

const FITTING_STANDARDS = [
  { id: "BSP", label: "BSP (60° Cone)" },
  { id: "JIC", label: "JIC (37° Flare)" },
  { id: "DIN", label: "Metric DIN (DKOL/DKOS)" },
  { id: "ORFS", label: "ORFS (O-Ring Face Seal)" },
  { id: "SAE61", label: "SAE Code 61/62 Flange" },
];

const ANGLES = ["Straight (0°)", "45° Elbow", "90° Elbow"];

const SLEEVE_OPTIONS = [
  { id: "Standard", label: "Standard Synthetic Rubber", note: "MSHA abrasion-resistant outer cover", temp: "-40°C to +100°C" },
  { id: "Spiral", label: "HDPE Spiral Abrasion Guard", note: "Prevents hose-to-chassis rub & pinch wear", temp: "-40°C to +100°C" },
  { id: "Pyro", label: "Pyro-Jacket Silicone Fire Sleeve", note: "Smelter, potline & rolling mill molten splash protection", temp: "Up to +260°C cont. / +1090°C flash" },
];

export default function HoseConfigurator() {
  const [seriesId, setSeriesId] = useState<string>("4sp");
  const [selectedDash, setSelectedDash] = useState<string>("-12");
  const [endA, setEndA] = useState<string>("BSP");
  const [angleA, setAngleA] = useState<string>("Straight (0°)");
  const [endB, setEndB] = useState<string>("SAE61");
  const [angleB, setAngleB] = useState<string>("90° Elbow");
  const [sleeveId, setSleeveId] = useState<string>("Pyro");
  const [lengthMm, setLengthMm] = useState<string>("1500");
  const [copiedSpec, setCopiedSpec] = useState(false);

  // Quick Pressure Converter state
  const [converterPsi, setConverterPsi] = useState<string>("5000");

  const activeSeries = useMemo(
    () => HOSE_SERIES.find((s) => s.id === seriesId) || HOSE_SERIES[2],
    [seriesId]
  );

  const activeBore = useMemo(() => {
    const match = activeSeries.bores.find((b) => b.dash === selectedDash);
    return match || activeSeries.bores[Math.min(2, activeSeries.bores.length - 1)];
  }, [activeSeries, selectedDash]);

  const activeSleeve = useMemo(
    () => SLEEVE_OPTIONS.find((s) => s.id === sleeveId) || SLEEVE_OPTIONS[0],
    [sleeveId]
  );

  const burstPsi = activeBore.psi * 4;
  const burstBar = activeBore.bar * 4;
  const mpa = (activeBore.bar * 0.1).toFixed(1);

  const generatedSpecCode = `BH-${activeSeries.id.toUpperCase()}-${activeBore.dn}-${endA}/${endB}-L${lengthMm || "1000"}-${sleeveId.toUpperCase()}`;

  const fullSpecSummary =
    `Spec ID: ${generatedSpecCode}\n` +
    `Hose Series: ${activeSeries.code} (${activeSeries.standard})\n` +
    `Bore Size: ${activeBore.size} (${activeBore.dn} / Dash ${activeBore.dash})\n` +
    `Working Pressure: ${activeBore.bar} Bar (${activeBore.psi.toLocaleString()} PSI)\n` +
    `Min Burst (4:1): ${burstBar} Bar (${burstPsi.toLocaleString()} PSI)\n` +
    `End A: ${endA} — ${angleA}\n` +
    `End B: ${endB} — ${angleB}\n` +
    `Overall Cut Length: ${lengthMm || "Custom"} mm\n` +
    `Outer Protection: ${activeSleeve.label}`;

  const handleCopySpec = () => {
    navigator.clipboard.writeText(fullSpecSummary);
    setCopiedSpec(true);
    setTimeout(() => setCopiedSpec(false), 2500);
  };

  const parsedPsi = parseFloat(converterPsi) || 0;
  const convertedBar = (parsedPsi * 0.0689476).toFixed(1);
  const convertedMpa = (parsedPsi * 0.00689476).toFixed(2);

  return (
    <section id="hose-builder" className="py-24 bg-[#061326] text-white relative overflow-hidden border-y border-white/10 scroll-mt-20">
      {/* Subtle Engineering Blueprint Grid */}
      <div className="absolute inset-0 bg-engineering-grid pointer-events-none opacity-80" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#FF6A00]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 font-mono text-[11px] uppercase tracking-widest text-[#FF6A00] mb-4">
              <Sliders size={13} />
              <span>Interactive Engineering Utility</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              Hydraulic Assembly Spec Builder
            </h2>
            <p className="text-slate-300 text-base md:text-lg mt-3 leading-relaxed">
              Configure your hose standard, bore diameter, end terminations, and thermal protection to verify working pressure ratings and dispatch an exact RFQ specification to our engineering desk.
            </p>
          </div>

          {/* Inline PSI / BAR / MPa Converter Pill */}
          <div className="bg-white/5 border border-white/15 rounded-2xl p-4 backdrop-blur-md shrink-0">
            <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1.5">
              <Gauge size={12} className="text-[#FF6A00]" />
              <span>Quick Pressure Converter</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <div className="flex items-center bg-[#081C3A] border border-white/15 rounded-xl px-3 min-h-[44px]">
                <input
                  type="number"
                  min={0}
                  value={converterPsi}
                  onChange={(e) => setConverterPsi(e.target.value)}
                  aria-label="PSI input"
                  className="w-20 min-h-[40px] bg-transparent text-white font-bold outline-none tabular-nums"
                />
                <span className="text-slate-400 text-[10px]">PSI</span>
              </div>
              <span className="text-slate-500">=</span>
              <div className="text-[#FF6A00] font-bold tabular-nums">{convertedBar} BAR</div>
              <span className="text-slate-600">/</span>
              <div className="text-emerald-400 font-bold tabular-nums">{convertedMpa} MPa</div>
            </div>
          </div>
        </div>

        {/* Configurator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: 3-Step Configuration Controls */}
          <div className="lg:col-span-7 space-y-6 bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
            {/* STEP 1: Hose Series */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                  01 / Select Hose Construction &amp; Standard
                </span>
                <span className="font-mono text-[11px] text-[#FF6A00]">{activeSeries.standard}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {HOSE_SERIES.map((series) => {
                  const selected = series.id === seriesId;
                  return (
                    <button
                      key={series.id}
                      type="button"
                      onClick={() => {
                        setSeriesId(series.id);
                        if (!series.bores.some((b) => b.dash === selectedDash)) {
                          setSelectedDash(series.bores[0].dash);
                        }
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        selected
                          ? "bg-[#FF6A00] border-[#FF6A00] text-white shadow-lg shadow-[#FF6A00]/25"
                          : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="font-mono font-bold text-sm">{series.code}</div>
                      <div className={`text-[11px] mt-0.5 ${selected ? "text-white/90" : "text-slate-400"}`}>
                        {series.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: Bore Size */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                  02 / Nominal Bore Diameter (ID)
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  Selected: <strong className="text-white">{activeBore.size} ({activeBore.dn})</strong>
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {activeSeries.bores.map((bore) => {
                  const selected = bore.dash === activeBore.dash;
                  return (
                    <button
                      key={bore.dash}
                      type="button"
                      onClick={() => setSelectedDash(bore.dash)}
                      className={`min-h-[44px] py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                        selected
                          ? "bg-white text-[#061326] border-white font-bold shadow-md"
                          : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      <div className="font-mono text-xs font-bold">{bore.size}</div>
                      <div className={`font-mono text-[10px] ${selected ? "text-[#FF6A00]" : "text-slate-400"}`}>
                        {bore.dn}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Live Pressure & Spec Summary Pill (Immediate thumb-zone feedback) */}
            <div className="lg:hidden bg-[#0A2E6E]/45 border border-[#FF6A00]/40 rounded-2xl p-3.5 flex items-center justify-between gap-3">
              <div className="font-mono">
                <div className="text-[10px] text-[#FF6A00] font-bold uppercase tracking-wider">
                  LIVE SPEC: {activeSeries.code} · {activeBore.size}
                </div>
                <div className="text-sm font-black text-white tabular-nums mt-0.5">
                  {activeBore.bar} BAR <span className="text-xs font-semibold text-slate-300">({activeBore.psi.toLocaleString()} PSI)</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  openQuoteModal("Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)", fullSpecSummary)
                }
                className="min-h-[44px] px-3.5 rounded-xl bg-[#FF6A00] text-white font-mono text-[11px] font-bold uppercase tracking-wider shrink-0 cursor-pointer"
              >
                Quote →
              </button>
            </div>

            {/* STEP 3: End Terminations & Length */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                  03A / End Fitting A &amp; Angle
                </label>
                <div className="space-y-2">
                  <select
                    value={endA}
                    onChange={(e) => setEndA(e.target.value)}
                    className="w-full min-h-[44px] bg-[#081C3A] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white outline-none focus:border-[#FF6A00]"
                  >
                    {FITTING_STANDARDS.map((f) => (
                      <option key={f.id} value={f.id}>{f.label}</option>
                    ))}
                  </select>
                  <select
                    value={angleA}
                    onChange={(e) => setAngleA(e.target.value)}
                    className="w-full min-h-[44px] bg-[#081C3A] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-300 outline-none focus:border-[#FF6A00]"
                  >
                    {ANGLES.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                  03B / End Fitting B &amp; Angle
                </label>
                <div className="space-y-2">
                  <select
                    value={endB}
                    onChange={(e) => setEndB(e.target.value)}
                    className="w-full min-h-[44px] bg-[#081C3A] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white outline-none focus:border-[#FF6A00]"
                  >
                    {FITTING_STANDARDS.map((f) => (
                      <option key={f.id} value={f.id}>{f.label}</option>
                    ))}
                  </select>
                  <select
                    value={angleB}
                    onChange={(e) => setAngleB(e.target.value)}
                    className="w-full min-h-[44px] bg-[#081C3A] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-300 outline-none focus:border-[#FF6A00]"
                  >
                    {ANGLES.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* STEP 4: Sleeve & Overall Length */}
            <div className="pt-2 border-t border-white/10 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SLEEVE_OPTIONS.map((sl) => {
                  const selected = sl.id === sleeveId;
                  return (
                    <button
                      key={sl.id}
                      type="button"
                      onClick={() => setSleeveId(sl.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? "bg-white/15 border-[#FF6A00] text-white"
                          : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-white mb-1">
                        {sl.id === "Pyro" ? (
                          <Flame size={13} className="text-[#FF6A00]" />
                        ) : (
                          <Shield size={13} className="text-emerald-400" />
                        )}
                        <span>{sl.id === "Pyro" ? "Fire Sleeve" : sl.id === "Spiral" ? "Spiral Guard" : "Standard"}</span>
                      </div>
                      <div className="text-[11px] leading-snug">{sl.note}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#081C3A]/80 border border-white/10 rounded-xl px-4 py-3">
                <label className="font-mono text-xs text-slate-300">
                  Overall Assembly Length (mm):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={150}
                    step={50}
                    value={lengthMm}
                    onChange={(e) => setLengthMm(e.target.value)}
                    className="w-28 min-h-[44px] bg-white/10 border border-white/15 rounded-lg px-3 py-2 text-sm font-mono font-bold text-white text-right outline-none focus:border-[#FF6A00]"
                  />
                  <span className="font-mono text-xs text-slate-400">mm</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Engineering Spec Sheet Readout */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#0A2E6E]/45 to-[#081C3A] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF6A00] font-bold block">
                  Generated Assembly Spec
                </span>
                <div className="font-mono font-bold text-base sm:text-lg text-white mt-0.5">
                  {generatedSpecCode}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopySpec}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer font-mono text-[11px]"
                title="Copy full specification"
              >
                {copiedSpec ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Key Pressure & Engineering Metrics */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-black/25 border border-white/10 rounded-2xl p-4">
                <span className="font-mono text-[10px] uppercase text-slate-400 block">Max Working Pressure</span>
                <div className="text-2xl sm:text-3xl font-black font-mono text-[#FF6A00] mt-1 tabular-nums">
                  {activeBore.bar} <span className="text-sm font-bold text-white">BAR</span>
                </div>
                <div className="font-mono text-xs text-slate-300 mt-0.5 tabular-nums">
                  {activeBore.psi.toLocaleString()} PSI · {mpa} MPa
                </div>
              </div>

              <div className="bg-black/25 border border-white/10 rounded-2xl p-4">
                <span className="font-mono text-[10px] uppercase text-slate-400 block">Min Burst (4:1 Safety)</span>
                <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400 mt-1 tabular-nums">
                  {burstBar} <span className="text-sm font-bold text-white">BAR</span>
                </div>
                <div className="font-mono text-xs text-slate-300 mt-0.5 tabular-nums">
                  {burstPsi.toLocaleString()} PSI Proof
                </div>
              </div>
            </div>

            {/* Detailed Telemetry List */}
            <div className="space-y-3 text-xs font-mono border-t border-white/10 pt-5 mb-6">
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Hose Reinforcement:</span>
                <span className="text-white font-semibold text-right">{activeSeries.layers}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Min Bend Radius:</span>
                <span className="text-white font-semibold tabular-nums">{activeBore.bendRadiusMm} mm</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">End A / End B:</span>
                <span className="text-white font-semibold text-right">
                  {endA} ({angleA.split(" ")[0]}) → {endB} ({angleB.split(" ")[0]})
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Thermal Rating:</span>
                <span className="text-white font-semibold text-right">{activeSleeve.temp}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Crimp Calibration:</span>
                <span className="text-emerald-400 font-semibold">±0.02 mm Micrometer Verified</span>
              </div>
            </div>

            {/* Application Note */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed mb-6">
              <strong className="text-white">Recommended Use:</strong> {activeSeries.summary}
            </div>

            {/* 1-Click Pre-Filled RFQ CTA */}
            <button
              type="button"
              onClick={() =>
                openQuoteModal("Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)", fullSpecSummary)
              }
              className="w-full bg-[#FF6A00] hover:bg-[#e65f00] text-white py-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#FF6A00]/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              <CheckCircle2 size={16} />
              <span>Request Enterprise Quote With This Spec</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
