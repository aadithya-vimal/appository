"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles, Menu, X, ArrowUpRight, Compass, ShieldCheck } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface GlassNavbarProps {
  isStandalone?: boolean;
  onOpenModal: () => void;
}

export const GlassNavbar: React.FC<GlassNavbarProps> = ({
  isStandalone = false,
  onOpenModal,
}) => {
  const { isMobileView, isTabletView } = useViewport();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [containerWidth, setContainerWidth] = useState<number>(1024);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => setContainerWidth(el.getBoundingClientRect().width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const showInlineNav = !isMobileView && !isTabletView && containerWidth >= 720;

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Optical Lab", href: "#console" },
    { label: "Architecture", href: "#metrics" },
    { label: "Tiers", href: "#pricing" },
  ];

  return (
    <header
      ref={headerRef}
      className="sticky top-0 left-0 right-0 z-40 w-full max-w-full px-3 sm:px-6 py-3 sm:py-4 transition-all"
    >
      <div className="max-w-7xl mx-auto w-full min-w-0">
        <div className="relative rounded-2xl px-3 sm:px-5 py-2.5 sm:py-3 bg-[#070a12]/70 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_0_rgba(0,0,0,0.37),inset_0_1px_0_0_rgba(255,255,255,0.25)] flex items-center justify-between gap-2 sm:gap-4 transition-all w-full min-w-0">
          {/* Logo brand */}
          <a href="#hero" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)] group-hover:scale-105 transition-transform flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm sm:text-lg tracking-tight text-white group-hover:text-cyan-200 transition-colors truncate">
              Glassmorphism
            </span>
          </a>

          {/* Desktop Navigation Links (container-width & viewport-mode aware) */}
          {showInlineNav && (
            <nav className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs lg:text-sm font-medium text-slate-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            {isStandalone && showInlineNav && (
              <a
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-all whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                <span>Themes</span>
              </a>
            )}

            <button
              onClick={onOpenModal}
              className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-cyan-500/80 to-blue-600/80 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold shadow-[0_0_20px_rgba(6,182,212,0.35)] border border-cyan-300/30 transition-all active:scale-[0.98] flex items-center gap-1 sm:gap-1.5 whitespace-nowrap"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile/Compact menu toggle */}
            {!showInlineNav && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white flex-shrink-0"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile / Compact Dropdown Menu */}
        {mobileMenuOpen && !showInlineNav && (
          <div className="mt-2 p-4 rounded-2xl bg-[#0b101d]/95 backdrop-blur-2xl border border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.6)] flex flex-col gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            {isStandalone && (
              <a
                href="/"
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-cyan-300 hover:bg-white/10 flex items-center justify-between"
              >
                <span>Back to Themes</span>
                <Compass className="w-4 h-4" />
              </a>
            )}
            <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400 px-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Translucent optical buffer active</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
