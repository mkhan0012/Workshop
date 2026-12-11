"use client";

import React, { useState, useMemo } from "react";
import {
  Gauge,
  ArrowRight,
  Sliders,
  CheckCircle2,
  Copy,
  Check,
  Calculator,
  Droplets,
  ShieldCheck,
} from "lucide-react";
import { openQuoteModal } from "./QuotePopup";

const PRESETS = [
  { label: "2,500 PSI", sub: "Light / Return", psi: 2500 },
  { label: "3,260 PSI", sub: "1SN / R1 Max", psi: 3260 },
  { label: "4,000 PSI", sub: "2SN / R2 Std", psi: 4000 },
  { label: "5,075 PSI", sub: "4SP 3/4\" Rating", psi: 5075 },
  { label: "6,090 PSI", sub: "4SH Extreme", psi: 6090 },
  { label: "6,450 PSI", sub: "4SP Peak Impulse", psi: 6450 },
];

const HOSE_CHART = [
  { series: "1SN (R1)", bore: "1/4\"", dn: "DN06", bar: 225, psi: 3260, burstPsi: 13040, bendMm: 100 },
  { series: "1SN (R1)", bore: "1/2\"", dn: "DN12", bar: 160, psi: 2320, burstPsi: 9280, bendMm: 180 },
  { series: "1SN (R1)", bore: "1\"", dn: "DN25", bar: 88, psi: 1275, burstPsi: 5100, bendMm: 300 },
  { series: "2SN (R2)", bore: "1/4\"", dn: "DN06", bar: 400, psi: 5800, burstPsi: 23200, bendMm: 100 },
  { series: "2SN (R2)", bore: "3/8\"", dn: "DN10", bar: 330, psi: 4785, burstPsi: 19140, bendMm: 130 },
  { series: "2SN (R2)", bore: "1/2\"", dn: "DN12", bar: 275, psi: 3990, burstPsi: 15960, bendMm: 180 },
  { series: "2SN (R2)", bore: "3/4\"", dn: "DN20", bar: 215, psi: 3120, burstPsi: 12480, bendMm: 240 },
  { series: "2SN (R2)", bore: "1\"", dn: "DN25", bar: 165, psi: 2395, burstPsi: 9580, bendMm: 300 },
  { series: "4SP", bore: "3/8\"", dn: "DN10", bar: 445, psi: 6450, burstPsi: 25800, bendMm: 180 },
  { series: "4SP", bore: "1/2\"", dn: "DN12", bar: 415, psi: 6020, burstPsi: 24080, bendMm: 230 },
  { series: "4SP", bore: "3/4\"", dn: "DN20", bar: 350, psi: 5075, burstPsi: 20300, bendMm: 300 },
  { series: "4SP", bore: "1\"", dn: "DN25", bar: 280, psi: 4060, burstPsi: 16240, bendMm: 340 },
  { series: "4SH / R15", bore: "3/4\"", dn: "DN20", bar: 420, psi: 6090, burstPsi: 24360, bendMm: 280 },
  { series: "4SH / R15", bore: "1\"", dn: "DN25", bar: 380, psi: 5510, burstPsi: 22040, bendMm: 340 },
  { series: "4SH / R15", bore: "1-1/4\"", dn: "DN32", bar: 325, psi: 4715, burstPsi: 18860, bendMm: 460 },
  { series: "4SH / R15", bore: "2\"", dn: "DN50", bar: 250, psi: 3625, burstPsi: 14500, bendMm: 700 },
];

const BORE_SIZES_MM = [
  { label: "1/4\" (DN06)", idMm: 6.4 },
  { label: "3/8\" (DN10)", idMm: 9.5 },
  { label: "1/2\" (DN12)", idMm: 12.7 },
  { label: "5/8\" (DN16)", idMm: 15.9 },
  { label: "3/4\" (DN20)", idMm: 19.0 },
  { label: "1\" (DN25)", idMm: 25.4 },
  { label: "1-1/4\" (DN32)", idMm: 31.8 },
  { label: "1-1/2\" (DN38)", idMm: 38.1 },
  { label: "2\" (DN50)", idMm: 50.8 },
];

export default function PsiCalculatorClient() {
  // 1. Live Multi-Unit Pressure State (stored canonically in PSI for bidirectional editing)
  const [psiRaw, setPsiRaw] = useState<string>("5075");
  const [copiedSummary, setCopiedSummary] = useState(false);

  // 2. Cylinder Force & Required PSI Calculator State
  const [cylMode, setCylMode] = useState<"forceFromPsi" | "psiFromLoad">("forceFromPsi");
  const [boreMm, setBoreMm] = useState<string>("125");
  const [rodMm, setRodMm] = useState<string>("70");
  const [cylPsi, setCylPsi] = useState<string>("3500");
  const [targetTons, setTargetTons] = useState<string>("25");

  // 3. Flow Rate -> Recommended Bore Size State
  const [flowLpm, setFlowLpm] = useState<string>("95");

  // 4. Chart Filter
  const [chartFilter, setChartFilter] = useState<string>("ALL");

  const psiVal = Math.max(0, parseFloat(psiRaw) || 0);
  const barVal = psiVal * 0.06894757;
  const mpaVal = psiVal * 0.006894757;
  const kgCm2Val = psiVal * 0.07030696;
  const kpaVal = psiVal * 6.894757;

  const updateFromBar = (val: string) => {
    const num = parseFloat(val);
    if (isNaN(num)) {
      setPsiRaw("");
    } else {
      setPsiRaw(String(Math.round(num * 14.5037738)));
    }
  };

  const updateFromMpa = (val: string) => {
    const num = parseFloat(val);
    if (isNaN(num)) {
      setPsiRaw("");
    } else {
      setPsiRaw(String(Math.round(num * 145.037738)));
    }
  };

  const updateFromKgCm2 = (val: string) => {
    const num = parseFloat(val);
    if (isNaN(num)) {
      setPsiRaw("");
    } else {
      setPsiRaw(String(Math.round(num * 14.223343)));
    }
  };

  const recommendedRating = useMemo(() => {
    if (psiVal <= 2200) return { code: "1SN (R1) or 2SN (R2)", tier: "Medium Pressure", color: "text-emerald-400" };
    if (psiVal <= 4000) return { code: "2SN (R2) or 4SP Spiral", tier: "Heavy Duty Industrial", color: "text-sky-400" };
    if (psiVal <= 5800) return { code: "4SP / 4SH Multi-Spiral", tier: "High-Impulse Mining / Mill", color: "text-[#FF6A00]" };
    return { code: "4SH / R15 Extreme Spiral", tier: "Ultra-High Surge Grade", color: "text-amber-300" };
  }, [psiVal]);

  const gaugePercent = Math.min(100, Math.round((psiVal / 6500) * 100));

  // Cylinder calculations
  const cylStats = useMemo(() => {
    const bore = Math.max(10, parseFloat(boreMm) || 0);
    const rod = Math.max(0, Math.min(bore - 5, parseFloat(rodMm) || 0));
    const extendAreaMm2 = Math.PI * Math.pow(bore / 2, 2);
    const retractAreaMm2 = extendAreaMm2 - Math.PI * Math.pow(rod / 2, 2);

    if (cylMode === "forceFromPsi") {
      const pPsi = Math.max(0, parseFloat(cylPsi) || 0);
      const pMpa = pPsi * 0.006894757;
      const extendKn = (pMpa * extendAreaMm2) / 1000;
      const retractKn = (pMpa * retractAreaMm2) / 1000;
      const extendTons = extendKn / 9.80665;
      const retractTons = retractKn / 9.80665;
      return {
        requiredPsi: pPsi,
        requiredBar: pPsi * 0.06894757,
        extendKn,
        retractKn,
        extendTons,
        retractTons,
        extendAreaCm2: extendAreaMm2 / 100,
      };
    } else {
      const tons = Math.max(0, parseFloat(targetTons) || 0);
      const forceN = tons * 9806.65;
      const reqMpa = forceN / extendAreaMm2;
      const reqBar = reqMpa * 10;
      const reqPsi = reqBar * 14.5037738;
      return {
        requiredPsi: reqPsi,
        requiredBar: reqBar,
        extendKn: forceN / 1000,
        retractKn: (reqMpa * retractAreaMm2) / 1000,
        extendTons: tons,
        retractTons: (reqMpa * retractAreaMm2) / 9806.65,
        extendAreaCm2: extendAreaMm2 / 100,
      };
    }
  }, [cylMode, boreMm, rodMm, cylPsi, targetTons]);

  const cylRecommendedHose = useMemo(() => {
    const p = cylStats.requiredPsi;
    if (p <= 2200) return "1SN / 2SN (Standard)";
    if (p <= 4000) return "2SN (R2) or 4SP Spiral";
    if (p <= 6000) return "4SP / 4SH Multi-Spiral";
    return "4SH / R15 (Extreme Pulse)";
  }, [cylStats.requiredPsi]);

  // Flow velocity recommendation (target ~6 m/s pressure line velocity)
  const flowRecommendation = useMemo(() => {
    const lpm = Math.max(1, parseFloat(flowLpm) || 0);
    // Required diameter (mm) for 6.0 m/s velocity: Q(L/min) = A(cm2) * v(m/s) * 6 => A = Q / (6 * 6)
    const idealBoreMm = Math.sqrt(((lpm / (6.0 * 6)) * 4) / Math.PI) * 10;
    const match = BORE_SIZES_MM.find((b) => b.idMm >= idealBoreMm) || BORE_SIZES_MM[BORE_SIZES_MM.length - 1];
    const areaCm2 = Math.PI * Math.pow(match.idMm / 20, 2);
    const actualVelocityMs = lpm / (areaCm2 * 6);
    return {
      recommended: match.label,
      idMm: match.idMm,
      velocityMs: actualVelocityMs.toFixed(2),
    };
  }, [flowLpm]);

  const filteredChart = useMemo(() => {
    if (chartFilter === "ALL") return HOSE_CHART;
    return HOSE_CHART.filter((row) => row.series.startsWith(chartFilter));
  }, [chartFilter]);

  const handleCopyMeasurement = () => {
    const text =
      `BHARAT HYDRAULICS — PSI MEASUREMENT SUMMARY\n` +
      `Pressure: ${psiVal.toLocaleString()} PSI = ${barVal.toFixed(1)} BAR = ${mpaVal.toFixed(2)} MPa = ${kgCm2Val.toFixed(1)} kg/cm2\n` +
      `Recommended Hose Rating: ${recommendedRating.code} (4:1 Burst >= ${(psiVal * 4).toLocaleString()} PSI)`;
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <div className="space-y-12">
      {/* 1. LIVE BIDIRECTIONAL PSI MEASUREMENT CONVERTER */}
      <div className="bg-[#061326] text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid opacity-60 pointer-events-none" />
        <div className="relative z-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] flex items-center gap-2 mb-1.5">
                <Gauge size={14} />
                <span>Free Tool 01 // Multi-Unit Pressure Measurement</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Instant PSI ↔ BAR ↔ MPa ↔ kg/cm² Converter
              </h2>
            </div>

            <button
              type="button"
              onClick={handleCopyMeasurement}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer self-start md:self-auto"
            >
              {copiedSummary ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied Measurement</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Copy Reading</span>
                </>
              )}
            </button>
          </div>

          {/* Preset Quick Chips */}
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 block mb-2.5">
              Quick Industrial Pressure Presets:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.psi}
                  type="button"
                  onClick={() => setPsiRaw(String(p.psi))}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl border font-mono text-xs transition-all cursor-pointer text-left ${
                    Math.round(psiVal) === p.psi
                      ? "bg-[#FF6A00] border-[#FF6A00] text-white font-bold shadow-md"
                      : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <div className="font-bold">{p.label}</div>
                  <div className={`text-[10px] ${Math.round(psiVal) === p.psi ? "text-white/90" : "text-slate-400"}`}>
                    {p.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 4 Editable Input Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white/[0.06] border border-[#FF6A00]/50 rounded-2xl p-4">
              <label htmlFor="input-psi" className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF6A00] block mb-1.5">
                PSI (lb/in²)
              </label>
              <input
                id="input-psi"
                type="number"
                min={0}
                value={psiRaw}
                onChange={(e) => setPsiRaw(e.target.value)}
                className="w-full min-h-[44px] bg-[#081C3A] border border-white/15 rounded-xl px-3.5 py-2 text-2xl font-mono font-black text-white outline-none focus:border-[#FF6A00] tabular-nums"
              />
            </div>

            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4">
              <label htmlFor="input-bar" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 block mb-1.5">
                BAR
              </label>
              <input
                id="input-bar"
                type="number"
                min={0}
                step="0.1"
                value={psiRaw === "" ? "" : Number(barVal.toFixed(1))}
                onChange={(e) => updateFromBar(e.target.value)}
                className="w-full min-h-[44px] bg-[#081C3A] border border-white/15 rounded-xl px-3.5 py-2 text-2xl font-mono font-black text-white outline-none focus:border-[#FF6A00] tabular-nums"
              />
            </div>

            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4">
              <label htmlFor="input-mpa" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 block mb-1.5">
                MPa (Megapascal)
              </label>
              <input
                id="input-mpa"
                type="number"
                min={0}
                step="0.1"
                value={psiRaw === "" ? "" : Number(mpaVal.toFixed(2))}
                onChange={(e) => updateFromMpa(e.target.value)}
                className="w-full min-h-[44px] bg-[#081C3A] border border-white/15 rounded-xl px-3.5 py-2 text-2xl font-mono font-black text-emerald-400 outline-none focus:border-[#FF6A00] tabular-nums"
              />
            </div>

            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4">
              <label htmlFor="input-kgcm2" className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 block mb-1.5">
                kg/cm² (Atm Tech)
              </label>
              <input
                id="input-kgcm2"
                type="number"
                min={0}
                step="0.1"
                value={psiRaw === "" ? "" : Number(kgCm2Val.toFixed(1))}
                onChange={(e) => updateFromKgCm2(e.target.value)}
                className="w-full min-h-[44px] bg-[#081C3A] border border-white/15 rounded-xl px-3.5 py-2 text-2xl font-mono font-black text-white outline-none focus:border-[#FF6A00] tabular-nums"
              />
            </div>
          </div>

          {/* Live Pressure Zone & Safety Readout */}
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 block">
                  Recommended Hose Grade · {kpaVal.toLocaleString(undefined, { maximumFractionDigits: 0 })} kPa
                </span>
                <div className={`text-xl font-black font-mono mt-0.5 ${recommendedRating.color}`}>
                  {recommendedRating.code}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="px-3.5 py-2 rounded-xl bg-black/30 border border-white/10 font-mono text-xs">
                  <span className="text-slate-400">4:1 Min Burst: </span>
                  <strong className="text-white tabular-nums">{(psiVal * 4).toLocaleString()} PSI</strong>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      "Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)",
                      `PSI Calculator Spec: ${psiVal.toLocaleString()} PSI (${barVal.toFixed(1)} BAR) · Recommended: ${recommendedRating.code}`
                    )
                  }
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#e65f00] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Quote This PSI Rating</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Visual Scale Bar */}
            <div>
              <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 via-[#FF6A00] to-red-500 transition-all duration-300"
                  style={{ width: `${gaugePercent}%` }}
                />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-slate-400 mt-1.5">
                <span>0 PSI</span>
                <span>2,250 (1SN)</span>
                <span>4,000 (2SN)</span>
                <span>5,500 (4SP)</span>
                <span>6,450+ (4SH/R15)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. CYLINDER FORCE / REQUIRED PSI & FLOW VELOCITY TOOLS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cylinder Force <-> PSI Calculator */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] flex items-center gap-1.5 mb-1">
                <Calculator size={14} />
                <span>Free Tool 02 // Hydraulic Cylinder Calculator</span>
              </span>
              <h3 className="text-2xl font-black text-[#061326]">
                Measure Cylinder Tonnage &amp; Operating PSI
              </h3>
            </div>

            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setCylMode("forceFromPsi")}
                className={`min-h-[40px] px-3 rounded-lg font-mono text-[11px] font-bold transition-all cursor-pointer ${
                  cylMode === "forceFromPsi"
                    ? "bg-[#061326] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#061326]"
                }`}
              >
                PSI → Tons
              </button>
              <button
                type="button"
                onClick={() => setCylMode("psiFromLoad")}
                className={`min-h-[40px] px-3 rounded-lg font-mono text-[11px] font-bold transition-all cursor-pointer ${
                  cylMode === "psiFromLoad"
                    ? "bg-[#061326] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#061326]"
                }`}
              >
                Tons → Required PSI
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-[11px] font-bold uppercase text-slate-600 mb-1.5">
                Piston Bore (mm)
              </label>
              <input
                type="number"
                min={10}
                value={boreMm}
                onChange={(e) => setBoreMm(e.target.value)}
                className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 font-mono font-bold text-[#061326] outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold uppercase text-slate-600 mb-1.5">
                Rod Diameter (mm)
              </label>
              <input
                type="number"
                min={0}
                value={rodMm}
                onChange={(e) => setRodMm(e.target.value)}
                className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 font-mono font-bold text-[#061326] outline-none focus:border-[#FF6A00]"
              />
            </div>

            {cylMode === "forceFromPsi" ? (
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase text-[#FF6A00] mb-1.5">
                  Operating PSI
                </label>
                <input
                  type="number"
                  min={0}
                  value={cylPsi}
                  onChange={(e) => setCylPsi(e.target.value)}
                  className="w-full min-h-[44px] bg-slate-50 border border-[#FF6A00]/50 rounded-xl px-3.5 py-2 font-mono font-bold text-[#061326] outline-none focus:border-[#FF6A00]"
                />
              </div>
            ) : (
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase text-[#FF6A00] mb-1.5">
                  Target Load (Tons)
                </label>
                <input
                  type="number"
                  min={0}
                  value={targetTons}
                  onChange={(e) => setTargetTons(e.target.value)}
                  className="w-full min-h-[44px] bg-slate-50 border border-[#FF6A00]/50 rounded-xl px-3.5 py-2 font-mono font-bold text-[#061326] outline-none focus:border-[#FF6A00]"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-[#061326] text-white">
              <span className="font-mono text-[10px] text-slate-400 uppercase block">Extend Force</span>
              <div className="text-xl font-black font-mono text-[#FF6A00] mt-1 tabular-nums">
                {cylStats.extendTons.toFixed(1)} T
              </div>
              <div className="font-mono text-[10px] text-slate-300 tabular-nums">
                {cylStats.extendKn.toFixed(1)} kN
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="font-mono text-[10px] text-slate-500 uppercase block">Retract Force</span>
              <div className="text-xl font-black font-mono text-[#061326] mt-1 tabular-nums">
                {cylStats.retractTons.toFixed(1)} T
              </div>
              <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                {cylStats.retractKn.toFixed(1)} kN
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="font-mono text-[10px] text-slate-500 uppercase block">System PSI</span>
              <div className="text-xl font-black font-mono text-[#061326] mt-1 tabular-nums">
                {Math.round(cylStats.requiredPsi).toLocaleString()}
              </div>
              <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                {cylStats.requiredBar.toFixed(1)} BAR
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
              <span className="font-mono text-[10px] text-emerald-700 uppercase block">Piston Area</span>
              <div className="text-xl font-black font-mono text-emerald-950 mt-1 tabular-nums">
                {cylStats.extendAreaCm2.toFixed(1)}
              </div>
              <div className="font-mono text-[10px] text-emerald-700">cm²</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <div className="font-mono text-xs text-slate-600">
              Recommended Line: <strong className="text-[#061326]">{cylRecommendedHose}</strong>
            </div>
            <button
              type="button"
              onClick={() =>
                openQuoteModal(
                  "Cylinder Seal Kits & Overhaul Support",
                  `Cylinder Spec: ${boreMm}mm Bore / ${rodMm}mm Rod @ ${Math.round(cylStats.requiredPsi)} PSI (${cylStats.extendTons.toFixed(1)} Tons). Recommended Hose: ${cylRecommendedHose}`
                )
              }
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#061326] hover:bg-[#FF6A00] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Quote Cylinder / Hose</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Flow Velocity & Bore Size Selector */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] flex items-center gap-1.5 mb-1">
                <Droplets size={14} />
                <span>Free Tool 03 // Flow &amp; Bore Sizer</span>
              </span>
              <h3 className="text-2xl font-black text-[#061326]">
                Hose Diameter by Pump Flow (LPM)
              </h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Undersized hoses overheat hydraulic oil and cause pressure drop. Enter your pump flow rate to find the optimal bore diameter at ~6 m/s pressure-line velocity.
            </p>

            <div>
              <label htmlFor="input-lpm" className="block font-mono text-[11px] font-bold uppercase text-slate-600 mb-1.5">
                Pump Flow Rate (Liters / Min)
              </label>
              <input
                id="input-lpm"
                type="number"
                min={1}
                value={flowLpm}
                onChange={(e) => setFlowLpm(e.target.value)}
                className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-lg font-mono font-bold text-[#061326] outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div className="bg-[#061326] text-white rounded-2xl p-5 space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF6A00] block">
                Optimal Hose Bore Size
              </span>
              <div className="text-2xl font-black font-mono text-white">
                {flowRecommendation.recommended}
              </div>
              <div className="font-mono text-xs text-slate-300">
                Actual Velocity: <strong className="text-emerald-400">{flowRecommendation.velocityMs} m/s</strong> · ID {flowRecommendation.idMm} mm
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              openQuoteModal(
                "Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)",
                `Flow Sizing Spec: ${flowLpm} LPM -> Recommended ${flowRecommendation.recommended} (${flowRecommendation.velocityMs} m/s)`
              )
            }
            className="w-full min-h-[44px] py-3 rounded-xl bg-slate-100 hover:bg-[#061326] text-[#061326] hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sliders size={14} />
            <span>Order {flowRecommendation.recommended} Assembly</span>
          </button>
        </div>
      </div>

      {/* 3. COMPLETE WORKING & BURST PSI REFERENCE CHART */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] flex items-center gap-1.5 mb-1">
              <ShieldCheck size={14} />
              <span>ISO 18752 / DIN EN 853 &amp; 856 Chart</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#061326]">
              Working &amp; 4:1 Burst PSI Reference Table
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {["ALL", "1SN", "2SN", "4SP", "4SH"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setChartFilter(f)}
                className={`min-h-[40px] px-3.5 rounded-xl font-mono text-xs font-bold transition-colors cursor-pointer ${
                  chartFilter === f
                    ? "bg-[#061326] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Series</th>
                <th className="py-3 px-4">Bore</th>
                <th className="py-3 px-4">Working PSI</th>
                <th className="py-3 px-4">Working BAR</th>
                <th className="py-3 px-4">4:1 Burst PSI</th>
                <th className="py-3 px-4">Bend Radius</th>
                <th className="py-3 pl-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredChart.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 pr-4 font-bold text-[#061326] whitespace-nowrap">{row.series}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {row.bore} <span className="text-slate-400">({row.dn})</span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#FF6A00] tabular-nums whitespace-nowrap">
                    {row.psi.toLocaleString()} PSI
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-700 tabular-nums whitespace-nowrap">
                    {row.bar} BAR
                  </td>
                  <td className="py-3.5 px-4 text-emerald-700 font-semibold tabular-nums whitespace-nowrap">
                    {row.burstPsi.toLocaleString()} PSI
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 tabular-nums whitespace-nowrap">{row.bendMm} mm</td>
                  <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        openQuoteModal(
                          "Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)",
                          `Quote from PSI Chart: ${row.series} ${row.bore} (${row.dn}) — ${row.psi} PSI / ${row.bar} BAR`
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#FF6A00] text-[#061326] hover:text-white font-bold text-[11px] transition-colors cursor-pointer"
                    >
                      <CheckCircle2 size={12} /> Quote
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
