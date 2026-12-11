"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function scrollToHashTarget(hash: string) {
  if (typeof window === "undefined" || !hash) return;
  const cleanId = hash.replace(/^\/?#/, "");
  if (!cleanId) return;
  const target = document.getElementById(cleanId);
  if (!target) return;

  const performScroll = () => {
    const el = document.getElementById(cleanId);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.resize();
      window.__lenis.scrollTo(el, { offset: -108, duration: 0.85 });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - 108;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  performScroll();

  // Re-verify target alignment once dynamic heights/images finish settling
  setTimeout(() => {
    const el = document.getElementById(cleanId);
    if (!el) return;
    const rectTop = el.getBoundingClientRect().top;
    if (Math.abs(rectTop - 108) > 48) {
      if (window.__lenis) {
        window.__lenis.resize();
        window.__lenis.scrollTo(el, { offset: -108, duration: 0.45 });
      } else {
        const top = rectTop + window.scrollY - 108;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  }, 500);
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    const handleHashChange = () => {
      if (window.location.hash) {
        scrollToHashTarget(window.location.hash);
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", handleHashChange);
      lenis.destroy();
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  // Ensure cross-page navigation to /#section scrolls accurately once route renders
  useEffect(() => {
    if (typeof window === "undefined") return;
    const pendingHash = sessionStorage.getItem("bh_pending_hash");
    const activeHash = pendingHash || window.location.hash;

    if (activeHash && pathname === "/") {
      sessionStorage.removeItem("bh_pending_hash");
      let attempts = 0;
      const tryScroll = () => {
        const cleanId = activeHash.replace(/^\/?#/, "");
        const el = document.getElementById(cleanId);
        if (el) {
          scrollToHashTarget(activeHash);
        } else if (attempts < 12) {
          attempts += 1;
          setTimeout(tryScroll, 80);
        }
      };
      const timer = setTimeout(tryScroll, 140);
      return () => clearTimeout(timer);
    }

    if (!activeHash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [pathname]);

  return <>{children}</>;
}
