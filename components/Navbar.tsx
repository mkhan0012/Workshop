"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Search,
  Sliders,
  Layers,
  Flame,
  Wrench,
  Truck,
  ShieldCheck,
  FileText,
  Command,
  Gauge,
} from "lucide-react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import Magnetic from "./Magnetic";
import { openQuoteModal } from "./QuotePopup";
import { scrollToHashTarget } from "./SmoothScroll";

const PRODUCT_PREVIEWS = [
  {
    name: "R1 / R2 / 4SP / 4SH Hoses",
    spec: "Up to 6,450 PSI · 1/4\" to 2\"",
    img: "/Hose.webp",
    href: "/#products",
    isHash: true,
    icon: Layers,
  },
  {
    name: "BSP, JIC, DIN & SAE Flanges",
    spec: "500+ Zero-Leak Terminations",
    img: "/hosecomponent.webp",
    href: "/#products",
    isHash: true,
    icon: Wrench,
  },
  {
    name: "Smelter Fire Sleeves & Guards",
    spec: "+260°C Pyro-Jacket Shielding",
    img: "/otherpic.webp",
    href: "/#products",
    isHash: true,
    icon: Flame,
  },
  {
    name: "Custom Spec Assembly Builder",
    spec: "Live Pressure & Bend Calculator",
    img: "/Workingmachine.webp",
    href: "/#hose-builder",
    isHash: true,
    icon: Sliders,
  },
];

const CORRIDOR_LINKS = [
  {
    name: "Jharsuguda Power & Smelter Belt",
    badge: "Aluminium & Thermal",
    distance: "Direct Highway",
    href: "/locations/jharsuguda",
  },
  {
    name: "Rourkela & Kalunga Steel Corridor",
    badge: "Steel & Rolling Mills",
    distance: "30 km · 45m ETA",
    href: "/locations/rourkela",
  },
  {
    name: "Sundargarh District Dispatch",
    badge: "24/7 Mobile Van",
    distance: "Full District",
    href: "/locations/sundargarh",
  },
  {
    name: "Keonjhar & Barbil Mining Belt",
    badge: "Mining Excavators",
    distance: "Same-Day Dispatch",
    href: "/locations/keonjhar",
  },
];

const QUICK_COMMANDS = [
  {
    id: "psi-tool",
    title: "Free Hydraulic PSI & Force Measurement Calculator",
    subtitle: "Convert PSI ↔ BAR ↔ MPa, cylinder tonnage, pump LPM bore & 4:1 burst ratings",
    tag: "FREE TOOL",
    action: "route",
    target: "/psi-calculator",
  },
  {
    id: "builder",
    title: "Launch Interactive Hose Spec Builder",
    subtitle: "Configure 1SN / 2SN / 4SP / 4SH, bore size, end fittings & pressure",
    tag: "TOOL",
    action: "hash",
    target: "/#hose-builder",
  },
  {
    id: "products",
    title: "Explore Visual Product Catalog (Hoses, Flanges & Sleeves)",
    subtitle: "Inspect R1, R2, Multi-Spiral assemblies & 500+ terminations",
    tag: "CATALOG",
    action: "hash",
    target: "/#products",
  },
  {
    id: "enterprise",
    title: "BH-TAG™ Asset Tagging & Plant AMC Readiness",
    subtitle: "60-second exact 1:1 replacement, 4-stage QA & GST PO billing",
    tag: "ENTERPRISE",
    action: "hash",
    target: "/#enterprise",
  },
  {
    id: "rfq-urgent",
    title: "Submit Urgent Breakdown / Shutdown RFQ",
    subtitle: "Direct dispatch to info@bharathydraulics.site with Reference ID",
    tag: "RFQ",
    action: "rfq",
    target: "Emergency On-Site Breakdown Dispatch",
  },
  {
    id: "jharsuguda",
    title: "Jharsuguda & Belpahar Aluminium / Power Support",
    subtitle: "Smelter potlines, OPGC thermal plants & coal handling fleets",
    tag: "CORRIDOR",
    action: "route",
    target: "/locations/jharsuguda",
  },
  {
    id: "rourkela",
    title: "Rourkela & Kalunga Steel Corridor Service",
    subtitle: "High-temp furnace fire sleeves & 4SP/4SH spiral assemblies",
    tag: "CORRIDOR",
    action: "route",
    target: "/locations/rourkela",
  },
  {
    id: "keonjhar",
    title: "Keonjhar & Barbil Iron Ore Mining Support",
    subtitle: "Excavator, rock breaker & mining dumper severe-duty hoses",
    tag: "CORRIDOR",
    action: "route",
    target: "/locations/keonjhar",
  },
  {
    id: "services",
    title: "Hydraulic Hose Repair & Crimping Capabilities",
    subtitle: "15-minute Rajgangpur shop fabrication & technical standards",
    tag: "SERVICES",
    action: "route",
    target: "/services/hydraulic-hose-repair",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<"products" | "corridors" | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
    setActiveMega(null);
    setIsCommandOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 28);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Global Cmd/Ctrl+K Command Palette shortcut + Mobile dock trigger
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsCommandOpen(false);
        setActiveMega(null);
      }
    };
    const handleOpenPalette = () => setIsCommandOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-spec-command-palette", handleOpenPalette);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-spec-command-palette", handleOpenPalette);
    };
  }, []);

  const filteredCommands = useMemo(() => {
    const q = commandQuery.trim().toLowerCase();
    if (!q) return QUICK_COMMANDS;
    return QUICK_COMMANDS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.tag.toLowerCase().includes(q)
    );
  }, [commandQuery]);

  const navigateToHash = (href: string) => {
    const hash = "#" + href.split("#")[1];
    setIsMobileMenuOpen(false);
    setActiveMega(null);
    setIsCommandOpen(false);

    if (pathname === "/") {
      window.history.pushState(null, "", hash);
      scrollToHashTarget(hash);
    } else {
      sessionStorage.setItem("bh_pending_hash", hash);
      router.push("/" + hash, { scroll: false });
    }
  };

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.includes("#")) return;
    e.preventDefault();
    navigateToHash(href);
  };

  const executeCommand = (cmd: (typeof QUICK_COMMANDS)[number]) => {
    setIsCommandOpen(false);
    setCommandQuery("");
    if (cmd.action === "hash") {
      navigateToHash(cmd.target);
    } else if (cmd.action === "rfq") {
      openQuoteModal(cmd.target);
    } else {
      router.push(cmd.target);
    }
  };

  const openMega = (menu: "products" | "corridors") => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMega(menu);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveMega(null);
      setHoveredId(null);
    }, 170);
  };

  const cancelCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  const isCorridorsActive = pathname.startsWith("/locations");
  const isServicesActive = pathname.startsWith("/services");
  const isAboutActive = pathname === "/about";
  const isPsiActive = pathname === "/psi-calculator";

  const navItems = [
    { id: "products", label: "PRODUCTS", href: "/#products", hasMega: "products" as const, isHash: true },
    { id: "builder", label: "SPEC BUILDER", href: "/#hose-builder", hasMega: null, isHash: true },
    { id: "psi", label: "PSI TOOL", href: "/psi-calculator", hasMega: null, isHash: false, active: isPsiActive },
    { id: "enterprise", label: "PLANT AMC", href: "/#enterprise", hasMega: null, isHash: true },
    { id: "services", label: "SERVICES", href: "/services/hydraulic-hose-repair", hasMega: null, isHash: false, active: isServicesActive },
    { id: "corridors", label: "CORRIDORS", href: "/locations/sundargarh", hasMega: "corridors" as const, isHash: false, active: isCorridorsActive },
    { id: "about", label: "ABOUT", href: "/about", hasMega: null, isHash: false, active: isAboutActive },
  ];

  return (
    <>
      {/* Zero-Height Sticky Floating Dock Container (Floats seamlessly over dark hero & light sections) */}
      <div className="sticky top-0 z-50 h-0 overflow-visible pointer-events-none">
        <header
          className={`mx-auto px-3 sm:px-6 max-w-7xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${
            isScrolled ? "pt-3" : "pt-3.5"
          }`}
          onMouseEnter={cancelCloseMega}
          onMouseLeave={scheduleCloseMega}
        >
          {/* Floating Frosted Porcelain Dock */}
          <div
            className={`relative rounded-2xl backdrop-blur-2xl border transition-all duration-300 flex items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-5 overflow-hidden ${
              isScrolled
                ? "bg-white/95 border-slate-300/80 py-2 shadow-[0_18px_50px_rgba(6,19,38,0.16)]"
                : "bg-white/92 border-white/60 py-2.5 shadow-[0_12px_40px_rgba(6,19,38,0.22)]"
            }`}
          >
            {/* Bottom Micro Scroll Telemetry Bar */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#FF6A00] via-[#FFA154] to-[#0A2E6E] origin-left pointer-events-none"
              style={{ scaleX: scrollYProgress }}
            />

            {/* Brand Emblem */}
            <Link href="/" className="flex items-center cursor-pointer group shrink-0">
              <div
                className={`relative transition-all duration-300 ${
                  isScrolled
                    ? "w-[138px] h-[40px] md:w-[175px] md:h-[48px]"
                    : "w-[148px] h-[42px] md:w-[195px] md:h-[54px]"
                }`}
              >
                <Image
                  src="/logo2.webp"
                  alt="Bharat Hydraulics Logo"
                  fill
                  sizes="(max-width: 768px) 148px, 195px"
                  className="object-contain object-left group-hover:opacity-85 transition-opacity"
                  priority
                />
              </div>
            </Link>

            {/* Center Interactive Sliding-Pill Navigation */}
            <nav
              onMouseLeave={() => setHoveredId(null)}
              className="hidden lg:flex items-center gap-0.5 bg-slate-100/90 border border-slate-200/80 rounded-xl p-1 relative"
              aria-label="Main Navigation"
            >
              {navItems.map((item) => {
                const isHovered = hoveredId === item.id || (item.hasMega && activeMega === item.hasMega);
                const isActive = Boolean(item.active);

                if (item.hasMega) {
                  return (
                    <div
                      key={item.id}
                      className="relative"
                      onMouseEnter={() => {
                        setHoveredId(item.id);
                        openMega(item.hasMega);
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (item.hasMega === "products") {
                            navigateToHash("/#products");
                          } else {
                            setActiveMega((prev) => (prev === item.hasMega ? null : item.hasMega));
                          }
                        }}
                        aria-expanded={activeMega === item.hasMega}
                        className={`relative z-10 flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                          isHovered
                            ? "text-white"
                            : isActive
                            ? "text-[#061326]"
                            : "text-slate-700"
                        }`}
                      >
                        {isHovered && (
                          <motion.span
                            layoutId="nav-hover-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[#061326] shadow-sm -z-10"
                          />
                        )}
                        {isActive && !isHovered && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                        )}
                        <span>{item.label}</span>
                        <ChevronDown
                          size={11}
                          className={`transition-transform duration-200 ${
                            activeMega === item.hasMega ? "rotate-180 text-[#FF6A00]" : ""
                          }`}
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => {
                      setHoveredId(item.id);
                      setActiveMega(null);
                    }}
                    onClick={(e) => (item.isHash ? handleHashClick(e, item.href) : undefined)}
                    className={`relative z-10 flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold tracking-wider whitespace-nowrap transition-colors ${
                      isHovered
                        ? "text-white"
                        : isActive
                        ? "text-[#061326]"
                        : "text-slate-700"
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#061326] shadow-sm -z-10"
                      />
                    )}
                    {isActive && !isHovered && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                    )}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Command Cluster */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {/* Interactive Quick Spec Search / Command Palette Trigger */}
              <button
                type="button"
                onClick={() => setIsCommandOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-700 font-mono text-[11px] font-semibold transition-all cursor-pointer group"
                title="Quick Spec & Corridor Finder (Ctrl+K)"
              >
                <Search size={13} className="text-[#FF6A00]" />
                <span className="hidden xl:inline">Specs</span>
                <kbd className="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-mono bg-white border border-slate-300 rounded text-slate-500">
                  <Command size={9} />K
                </kbd>
              </button>

              <Magnetic strength={0.16}>
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="bg-[#061326] hover:bg-[#FF6A00] text-white px-4 xl:px-5 py-2.5 rounded-xl font-mono font-bold text-[11px] tracking-wider uppercase transition-all shadow-[0_6px_20px_rgba(6,19,38,0.22)] flex items-center gap-2 active:scale-95 cursor-pointer group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover:bg-white animate-pulse" />
                  <span>SUBMIT RFQ</span>
                  <ArrowUpRight
                    size={14}
                    className="text-[#FF6A00] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </button>
              </Magnetic>
            </div>

            {/* Mobile Controls (44x44px touch targets) */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setIsCommandOpen(true)}
                className="w-11 h-11 rounded-xl bg-slate-100 text-[#061326] hover:bg-slate-200 transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Open Spec Finder"
              >
                <Search size={19} />
              </button>
              <button
                type="button"
                className="w-11 h-11 rounded-xl bg-[#061326] text-white hover:bg-[#0A2E6E] transition-colors flex items-center justify-center cursor-pointer"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>

          {/* INTERACTIVE OBSIDIAN MEGA-DECK (Products & Corridors) */}
          <AnimatePresence>
            {activeMega && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.985 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                onMouseEnter={cancelCloseMega}
                onMouseLeave={scheduleCloseMega}
                className="hidden lg:block pt-2.5 before:absolute before:-top-3 before:inset-x-0 before:h-4 before:content-[''] relative"
              >
                <div className="rounded-3xl bg-[#061326]/96 backdrop-blur-2xl border border-white/15 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.45)] text-white">
                  {activeMega === "products" ? (
                    <div>
                      <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF6A00] block">
                            In-Stock Engineering Inventory
                          </span>
                          <div className="text-lg font-black text-white">
                            Visual Product Catalog &amp; Custom Assembly Builder
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateToHash("/#products")}
                          className="font-mono text-xs font-bold text-[#FF6A00] hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <span>Inspect Full Catalog</span>
                          <ArrowUpRight size={14} />
                        </button>
                      </div>

                      <div className="grid grid-cols-4 gap-4 mb-4">
                        {PRODUCT_PREVIEWS.map((prod) => (
                          <button
                            key={prod.name}
                            type="button"
                            onClick={() => navigateToHash(prod.href)}
                            className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-[#FF6A00]/60 overflow-hidden text-left transition-all cursor-pointer"
                          >
                            <div className="relative h-28 w-full bg-slate-900 overflow-hidden">
                              <Image
                                src={prod.img}
                                alt={prod.name}
                                fill
                                loading="eager"
                                quality={75}
                                sizes="25vw"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#061326] via-transparent to-transparent" />
                              <div className="absolute bottom-2 left-3 w-7 h-7 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center shadow-md">
                                <prod.icon size={14} />
                              </div>
                            </div>
                            <div className="p-3.5">
                              <div className="font-bold text-xs text-white group-hover:text-[#FF6A00] transition-colors leading-snug">
                                {prod.name}
                              </div>
                              <div className="font-mono text-[10px] text-slate-400 mt-1">
                                {prod.spec}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>

                      <Link
                        href="/psi-calculator"
                        onClick={() => setActiveMega(null)}
                        className="mt-4 flex items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                            <Gauge size={16} />
                          </div>
                          <div>
                            <div className="font-bold text-xs text-white flex items-center gap-2">
                              <span>Free Hydraulic PSI &amp; Force Measurement Suite</span>
                              <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-emerald-500 text-[#061326] font-extrabold">FREE</span>
                            </div>
                            <div className="font-mono text-[10px] text-slate-300">
                              Convert PSI ↔ BAR ↔ MPa, calculate cylinder tons &amp; check 4:1 hose burst ratings
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight size={15} className="text-emerald-400 shrink-0" />
                      </Link>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF6A00] block">
                            Odisha Industrial Dispatch Belt
                          </span>
                          <div className="text-lg font-black text-white">
                            Rajgangpur Workshop &amp; 24/7 Regional Field Corridors
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-[10px] font-bold text-emerald-400">
                          <Truck size={12} />
                          <span>MOBILE VANS ON STANDBY</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-4">
                        {CORRIDOR_LINKS.map((corridor) => {
                          const active = pathname === corridor.href;
                          return (
                            <Link
                              key={corridor.href}
                              href={corridor.href}
                              onClick={() => setActiveMega(null)}
                              className={`group p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                                active
                                  ? "bg-[#FF6A00] border-[#FF6A00] text-white"
                                  : "bg-white/[0.04] hover:bg-white/[0.1] border-white/10 hover:border-[#FF6A00]/50 text-white"
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <span
                                    className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                      active ? "bg-black/20 text-white" : "bg-[#FF6A00]/20 text-[#FF6A00]"
                                    }`}
                                  >
                                    {corridor.badge}
                                  </span>
                                  <ArrowUpRight size={14} className="opacity-70 group-hover:opacity-100" />
                                </div>
                                <div className="font-bold text-sm leading-snug mb-1">
                                  {corridor.name}
                                </div>
                              </div>
                              <div
                                className={`font-mono text-[10px] mt-3 pt-2 border-t flex items-center gap-1.5 ${
                                  active ? "border-white/25 text-white" : "border-white/10 text-slate-400"
                                }`}
                              >
                                <MapPin size={11} />
                                <span>{corridor.distance}</span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Fullscreen Architectural Drawer */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden mt-2 bg-[#061326] text-white border border-white/15 rounded-2xl shadow-2xl overflow-hidden max-h-[82vh] overflow-y-auto"
              >
                <nav className="flex flex-col p-5 gap-2" aria-label="Mobile Navigation">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase tracking-widest pb-3 mb-1 border-b border-white/10">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck size={13} className="text-[#FF6A00]" />
                      <span>ISO 18752 · DIN EN 856</span>
                    </span>
                    <span className="text-emerald-400 font-bold">24/7 ACTIVE</span>
                  </div>

                  {navItems
                    .filter((i) => i.id !== "corridors" && i.id !== "products")
                    .map((link) => (
                      <Link
                        key={link.id}
                        href={link.href}
                        onClick={(e) => {
                          if (link.isHash) {
                            handleHashClick(e, link.href);
                          } else {
                            setIsMobileMenuOpen(false);
                          }
                        }}
                        className={`min-h-[44px] py-3 px-4 rounded-xl font-mono text-xs font-bold tracking-wider flex items-center justify-between transition-colors ${
                          link.active ? "bg-[#FF6A00] text-white" : "bg-white/[0.04] text-slate-200 hover:bg-white/10"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={14} className="text-[#FF6A00]" />
                      </Link>
                    ))}

                  {/* Visual Product Quick Cards inside Mobile Menu */}
                  <div className="mt-2 pt-3 border-t border-white/10">
                    <div className="px-1 mb-2.5 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF6A00]">
                        Product Catalog
                      </span>
                      <button
                        type="button"
                        onClick={() => navigateToHash("/#products")}
                        className="font-mono text-[10px] text-slate-300 underline cursor-pointer"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {PRODUCT_PREVIEWS.map((prod) => (
                        <button
                          key={prod.name}
                          type="button"
                          onClick={() => navigateToHash(prod.href)}
                          className="rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden text-left active:scale-[0.98] transition-transform cursor-pointer"
                        >
                          <div className="relative h-16 w-full bg-slate-900">
                            <Image
                              src={prod.img}
                              alt={prod.name}
                              fill
                              loading="eager"
                              quality={75}
                              sizes="45vw"
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#061326] via-transparent to-transparent" />
                          </div>
                          <div className="p-2.5">
                            <div className="font-bold text-[11px] text-white leading-tight line-clamp-1">
                              {prod.name}
                            </div>
                            <div className="font-mono text-[9px] text-slate-400 mt-0.5 line-clamp-1">
                              {prod.spec}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2 pt-3 border-t border-white/10">
                    <div className="px-1 mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF6A00] flex items-center gap-1.5">
                      <MapPin size={12} />
                      <span>Industrial Corridors</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {CORRIDOR_LINKS.map((corridor) => (
                        <Link
                          key={corridor.href}
                          href={corridor.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                            pathname === corridor.href
                              ? "bg-[#FF6A00] text-white"
                              : "bg-white/[0.04] text-slate-300 hover:bg-white/10"
                          }`}
                        >
                          <span>{corridor.name}</span>
                          <ArrowUpRight size={13} />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        openQuoteModal();
                        setIsMobileMenuOpen(false);
                      }}
                      className="min-h-[48px] bg-[#FF6A00] text-white w-full py-3.5 rounded-xl font-mono font-bold text-xs tracking-wider uppercase hover:bg-[#e65f00] transition-colors shadow-lg shadow-[#FF6A00]/25 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FileText size={15} />
                      <span>SUBMIT ENTERPRISE RFQ</span>
                    </button>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      {/* ENGINEERING COMMAND PALETTE MODAL (Ctrl+K / Specs Button) */}
      <AnimatePresence>
        {isCommandOpen && (
          <div
            className="fixed inset-0 z-[2100] bg-[#061326]/80 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Engineering Spec & Corridor Command Palette"
            onClick={() => setIsCommandOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#061326] border border-white/15 rounded-3xl shadow-2xl overflow-hidden text-white"
            >
              {/* Search Input Bar */}
              <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10 bg-white/[0.03]">
                <Search size={18} className="text-[#FF6A00] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={commandQuery}
                  onChange={(e) => setCommandQuery(e.target.value)}
                  placeholder="Search hoses (4SP, R2), flanges, cities..."
                  className="w-full min-h-[40px] bg-transparent text-sm text-white placeholder-slate-400 outline-none font-sans"
                />
                <button
                  type="button"
                  onClick={() => setIsCommandOpen(false)}
                  className="min-w-[40px] min-h-[40px] px-2.5 rounded-xl bg-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer shrink-0"
                  aria-label="Close Spec Finder"
                >
                  <span className="hidden sm:inline font-mono text-[10px]">ESC</span>
                  <X size={16} className="sm:hidden" />
                </button>
              </div>

              {/* Quick Actions List */}
              <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
                {filteredCommands.length === 0 ? (
                  <div className="p-6 text-center text-sm text-slate-400">
                    No direct match.{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setIsCommandOpen(false);
                        openQuoteModal("General Technical Query", `Spec query: ${commandQuery}`);
                      }}
                      className="text-[#FF6A00] underline font-semibold cursor-pointer"
                    >
                      Ask our engineering desk directly →
                    </button>
                  </div>
                ) : (
                  filteredCommands.map((cmd) => (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => executeCommand(cmd)}
                      className="w-full p-3.5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.08] border border-transparent hover:border-[#FF6A00]/40 text-left flex items-center justify-between gap-4 transition-all cursor-pointer group"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#FF6A00]/20 text-[#FF6A00]">
                            {cmd.tag}
                          </span>
                          <span className="font-bold text-sm text-white group-hover:text-[#FF6A00] transition-colors">
                            {cmd.title}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{cmd.subtitle}</p>
                      </div>
                      <ArrowUpRight size={15} className="text-slate-500 group-hover:text-[#FF6A00] shrink-0" />
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
