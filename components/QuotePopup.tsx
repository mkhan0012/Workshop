"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  Send,
  Copy,
  ExternalLink,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Mail,
  Sliders,
  Search,
} from "lucide-react";
import { scrollToHashTarget } from "./SmoothScroll";

export const openQuoteModal = (defaultService?: string, defaultDetails?: string) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-quote-modal", {
        detail: { service: defaultService || "", details: defaultDetails || "" },
      })
    );
  }
};

export const openSpecCommandPalette = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-spec-command-palette"));
  }
};

export default function QuotePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [copied, setCopied] = useState(false);
  const [priority, setPriority] = useState<"standard" | "urgent">("standard");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)",
    details: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const targetEmail = "info@bharathydraulics.site";

  // Show thumb-zone mobile dock only after scrolling past initial Hero view
  useEffect(() => {
    const handleScroll = () => {
      setShowMobileDock(window.scrollY > 240);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Listen for explicit triggers from navbar, hero, configurator, and subpage buttons
  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ service?: string; details?: string }>;
      setFormData((prev) => ({
        ...prev,
        service: customEvent.detail?.service || prev.service,
        details: customEvent.detail?.details || prev.details,
      }));
      setSubmitted(false);
      setErrorMessage("");
      setIsOpen(true);
    };

    window.addEventListener("open-quote-modal", handleOpen);
    return () => window.removeEventListener("open-quote-modal", handleOpen);
  }, []);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const buildFormattedBody = (refId?: string) => {
    const priorityLabel =
      priority === "urgent" ? "URGENT PLANT SHUTDOWN / BREAKDOWN" : "STANDARD PROCUREMENT RFQ";
    return (
      `BHARAT HYDRAULICS — ENTERPRISE RFQ / TECHNICAL DESK\n` +
      `====================================================\n` +
      (refId ? `Reference ID   : ${refId}\n` : "") +
      `Priority Tier  : ${priorityLabel}\n` +
      `Contact Name   : ${formData.name}\n` +
      `Company/Plant  : ${formData.company || "Not specified"}\n` +
      `Work Email     : ${formData.email}\n` +
      `Phone/WhatsApp : ${formData.phone || "Not specified"}\n` +
      `Requirement    : ${formData.service}\n\n` +
      `Technical Specifications / Part Details:\n` +
      `${formData.details}\n\n` +
      `====================================================\n` +
      `Dispatch Desk: ${targetEmail}\n` +
      `Portal: bharathydraulics.site`
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.details.trim()) {
      setErrorMessage("Please complete your name, work email, and technical specifications.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, priority }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || "Unable to register RFQ. Please verify your entries.");
        setIsSubmitting(false);
        return;
      }

      setReferenceId(data.referenceId || "");
      setSubmitted(true);
    } catch {
      setErrorMessage("Network error while preparing RFQ. You can still dispatch via Gmail Web or Copy Spec.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyDetailsToClipboard = () => {
    navigator.clipboard.writeText(buildFormattedBody(referenceId));
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const openMailClient = () => {
    const prefix = priority === "urgent" ? "[URGENT BREAKDOWN]" : "[ENTERPRISE RFQ]";
    const subject = encodeURIComponent(
      `${prefix} ${referenceId ? `(${referenceId}) ` : ""}${formData.service} — ${formData.company || formData.name}`
    );
    const body = encodeURIComponent(buildFormattedBody(referenceId));
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  const openGmailWeb = () => {
    const prefix = priority === "urgent" ? "[URGENT BREAKDOWN]" : "[ENTERPRISE RFQ]";
    const subject = encodeURIComponent(
      `${prefix} ${referenceId ? `(${referenceId}) ` : ""}${formData.service} — ${formData.company || formData.name}`
    );
    const body = encodeURIComponent(buildFormattedBody(referenceId));
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${targetEmail}&su=${subject}&body=${body}`,
      "_blank"
    );
  };

  const resetAndClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setErrorMessage("");
    }, 300);
  };

  return (
    <>
      {/* Desktop Floating Enterprise RFQ Trigger */}
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setErrorMessage("");
          setIsOpen(true);
        }}
        className="hidden lg:flex fixed bottom-8 right-8 z-[100] bg-[#061326] hover:bg-[#0A2E6E] text-white px-5 py-3.5 rounded-2xl shadow-[0_12px_36px_rgba(6,19,38,0.38)] hover:scale-[1.03] active:scale-95 transition-all items-center gap-2.5 group border border-white/15 cursor-pointer"
        aria-label="Open Enterprise RFQ Desk"
      >
        <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shrink-0" />
        <FileText className="w-4 h-4 text-[#FF6A00]" />
        <span className="font-mono font-bold text-xs tracking-wider uppercase">
          Enterprise RFQ
        </span>
      </button>

      {/* Mobile Native Thumb-Zone Action Dock (Appears smoothly on scroll so Hero metrics remain unobstructed) */}
      <AnimatePresence>
        {showMobileDock && !isOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="lg:hidden fixed bottom-3 inset-x-3 z-[100]"
          >
            <div className="bg-[#061326]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (window.location.pathname === "/") {
                    window.history.pushState(null, "", "#hose-builder");
                    scrollToHashTarget("#hose-builder");
                  } else {
                    sessionStorage.setItem("bh_pending_hash", "#hose-builder");
                    window.location.href = "/#hose-builder";
                  }
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-white/[0.06] hover:bg-white/15 text-slate-200 font-mono text-[11px] font-bold flex items-center justify-center gap-1.5 px-2 transition-colors cursor-pointer"
              >
                <Sliders size={14} className="text-[#FF6A00] shrink-0" />
                <span>Builder</span>
              </button>

              <button
                type="button"
                onClick={openSpecCommandPalette}
                className="min-h-[44px] min-w-[44px] rounded-xl bg-white/[0.06] hover:bg-white/15 text-slate-200 font-mono text-[11px] font-bold flex items-center justify-center gap-1.5 px-3 transition-colors cursor-pointer"
                aria-label="Quick Spec Search"
              >
                <Search size={14} className="text-[#FF6A00]" />
                <span>Specs</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setErrorMessage("");
                  setIsOpen(true);
                }}
                className="flex-[1.35] min-h-[44px] rounded-xl bg-[#FF6A00] hover:bg-[#e65f00] text-white font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 px-3 shadow-md shadow-[#FF6A00]/25 transition-colors cursor-pointer"
              >
                <FileText size={14} />
                <span>Submit RFQ</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enterprise RFQ / Breakdown Dispatch Modal */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-[2000] flex items-end sm:items-center justify-center p-2 sm:p-6 bg-[#061326]/80 backdrop-blur-md overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={resetAndClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 24 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full relative overflow-hidden border border-slate-200 max-h-[92vh] overflow-y-auto my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Industrial Accent Strip */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#061326] via-[#FF6A00] to-[#0A2E6E] sticky top-0 z-20" />

              <div className="p-5 sm:p-8">
                {!submitted ? (
                  <>
                    {/* Header Row (Close button in dedicated flex layout — never overlaps badge on mobile) */}
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#061326] font-mono font-bold text-[10px] sm:text-[11px] uppercase tracking-wider mb-2.5">
                          <ShieldCheck size={12} className="text-[#FF6A00] shrink-0" />
                          <span>Enterprise RFQ &amp; Tech Desk</span>
                        </div>
                        <h2 id="modal-title" className="text-xl sm:text-3xl font-black text-[#061326] tracking-tight">
                          Submit RFQ or Technical Query
                        </h2>
                      </div>

                      <button
                        type="button"
                        onClick={resetAndClose}
                        className="w-11 h-11 rounded-full text-slate-500 hover:text-[#061326] bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label="Close modal"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-500 mb-5 leading-relaxed">
                      Direct dispatch to <strong className="text-[#061326]">{targetEmail}</strong> for GST-compliant quotes, plant shutdown kits, and 24/7 mobile van support.
                    </p>

                    {/* Priority Selector */}
                    <div className="grid grid-cols-2 gap-2 mb-5 p-1.5 bg-slate-100 rounded-xl border border-slate-200/80">
                      <button
                        type="button"
                        onClick={() => setPriority("standard")}
                        className={`min-h-[44px] px-2.5 rounded-lg font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          priority === "standard"
                            ? "bg-white text-[#061326] shadow-xs border border-slate-200"
                            : "text-slate-600 hover:text-[#061326]"
                        }`}
                      >
                        <FileText size={13} className="text-[#0A2E6E] shrink-0" />
                        <span>Standard RFQ</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPriority("urgent")}
                        className={`min-h-[44px] px-2.5 rounded-lg font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          priority === "urgent"
                            ? "bg-[#FF6A00] text-white shadow-sm"
                            : "text-slate-600 hover:text-[#FF6A00]"
                        }`}
                      >
                        <AlertTriangle size={13} className="shrink-0" />
                        <span>Shutdown / Urgent</span>
                      </button>
                    </div>

                    {errorMessage && (
                      <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl text-xs font-semibold border border-red-200">
                        {errorMessage}
                      </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Rajesh Mohanty"
                            className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#061326] outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                            Company / Plant Site
                          </label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="e.g. Vedanta Jharsuguda / Dalmia"
                            className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#061326] outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="procurement@company.com"
                            className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#061326] outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                            Phone / WhatsApp (Optional)
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#061326] outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Requirement Category
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#061326] outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
                        >
                          <option value="Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)">
                            Custom Hose Assembly (R1, R2, 4SP, 4SH, R15)
                          </option>
                          <option value="Plant AMC / Consignment Stock & Shutdown Kits">
                            Plant AMC / Consignment Stock &amp; Shutdown Kits
                          </option>
                          <option value="Emergency On-Site Breakdown Dispatch">
                            Emergency On-Site Breakdown Dispatch
                          </option>
                          <option value="Hydraulic Fittings, Flanges & Quick Couplings">
                            Hydraulic Fittings, Flanges &amp; Quick Couplings
                          </option>
                          <option value="Cylinder Seal Kits & Overhaul Support">
                            Cylinder Seal Kits &amp; Overhaul Support
                          </option>
                          <option value="BH-TAG Asset Tagging & Hose Audit">
                            BH-TAG™ Asset Tagging &amp; Hose Audit
                          </option>
                          <option value="General Technical Query">General Technical Query</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Technical Specifications / Part List *
                        </label>
                        <textarea
                          required
                          rows={3}
                          value={formData.details}
                          onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                          placeholder='Specify hose size (e.g. 3/4" 4SP), working pressure, end fittings (BSP/JIC/DIN/SAE Flange), length, or machine model...'
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-[#061326] outline-none focus:border-[#FF6A00] focus:bg-white transition-colors resize-none font-mono text-xs"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full min-h-[48px] bg-[#FF6A00] hover:bg-[#e65f00] disabled:opacity-60 text-white py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#FF6A00]/25 transition-all flex items-center justify-center gap-2 active:scale-[0.99] cursor-pointer"
                      >
                        <Send size={15} />
                        <span>{isSubmitting ? "Generating RFQ Packet..." : "Generate & Dispatch RFQ"}</span>
                      </button>
                    </form>
                  </>
                ) : (
                  /* Submission Confirmation State */
                  <div className="text-center py-2">
                    <div className="flex justify-end mb-2">
                      <button
                        type="button"
                        onClick={resetAndClose}
                        className="w-11 h-11 rounded-full text-slate-500 hover:text-[#061326] bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center cursor-pointer"
                        aria-label="Close modal"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                      <CheckCircle2 size={34} />
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-mono text-[11px] font-bold text-[#061326] mb-3">
                      <span>REF: {referenceId}</span>
                    </div>

                    <h3 className="text-2xl font-black text-[#061326] mb-2">RFQ Packet Ready</h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed mb-6">
                      Send this formatted RFQ directly to <strong className="text-[#061326]">{targetEmail}</strong> using Gmail Web, your mail app, or copy the specification packet below:
                    </p>

                    <div className="bg-slate-50 rounded-2xl p-4 text-left border border-slate-200 mb-6 text-xs text-slate-700 font-mono space-y-1">
                      <div><strong>REFERENCE:</strong> {referenceId}</div>
                      <div><strong>PRIORITY:</strong> {priority === "urgent" ? "URGENT BREAKDOWN" : "STANDARD RFQ"}</div>
                      <div><strong>COMPANY:</strong> {formData.company || formData.name}</div>
                      <div><strong>CATEGORY:</strong> {formData.service}</div>
                      <div className="pt-2 text-slate-500 line-clamp-3 border-t border-slate-200 mt-2">{formData.details}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                      <button
                        type="button"
                        onClick={openGmailWeb}
                        className="min-h-[44px] bg-[#061326] hover:bg-[#0A2E6E] text-white px-4 py-3 rounded-xl font-mono font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <ExternalLink size={14} /> Gmail Web
                      </button>
                      <button
                        type="button"
                        onClick={openMailClient}
                        className="min-h-[44px] bg-[#FF6A00] hover:bg-[#e65f00] text-white px-4 py-3 rounded-xl font-mono font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Mail size={14} /> Mail App
                      </button>
                      <button
                        type="button"
                        onClick={copyDetailsToClipboard}
                        className="min-h-[44px] bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-3 rounded-xl font-mono font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Copy size={14} /> {copied ? "Copied!" : "Copy Spec"}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="min-h-[44px] px-4 text-xs font-mono font-bold text-slate-500 hover:text-[#061326] transition-colors underline cursor-pointer"
                    >
                      Done &amp; Close
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
