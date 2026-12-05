"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Cpu,
  Eye,
  Grid,
  Layers,
  Menu,
  Palette,
  RefreshCw,
  Shield,
  ShieldCheck,
  Sliders,
  Sparkles,
  Terminal,
  Type,
  X,
  Zap,
} from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { resolveThemeDesignSystem, ThemeDesignTokens } from "./themeDesignSystem";
import { resolveDomainProfile, DomainProfile } from "./themeDomainContent";

// ---------------------------------------------------------------------------
// Modal coordination (works inside ThemeRenderer or standalone)
// ---------------------------------------------------------------------------

type ModalType = "connect" | "tier";

interface ThemeActionContextValue {
  openModal: (type: ModalType) => void;
}

const ThemeActionContext = createContext<ThemeActionContextValue | null>(null);

const THEME_MODAL_EVENT = "appository:open-theme-modal";

export const ThemeActionProvider: React.FC<{ slug: string; children: React.ReactNode }> = ({
  slug,
  children,
}) => {
  const openModal = useCallback(
    (type: ModalType) => {
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(THEME_MODAL_EVENT, { detail: { slug, type } }));
      }
    },
    [slug]
  );

  return (
    <ThemeActionContext.Provider value={{ openModal }}>
      {children}
    </ThemeActionContext.Provider>
  );
};

function useThemeModalTrigger(slug: string) {
  const ctx = useContext(ThemeActionContext);
  return useCallback(
    (type: ModalType) => {
      if (ctx) {
        ctx.openModal(type);
      } else if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(THEME_MODAL_EVENT, { detail: { slug, type } }));
      }
    },
    [ctx, slug]
  );
}

// ---------------------------------------------------------------------------
// Shared style helpers
// ---------------------------------------------------------------------------

function cardStyle(t: ThemeDesignTokens, extra?: React.CSSProperties): React.CSSProperties {
  return {
    backgroundColor: t.surface,
    color: t.fg,
    borderColor: t.border,
    borderWidth: t.borderWidth,
    borderStyle: "solid",
    borderRadius: `${t.radiusPx}px`,
    boxShadow: t.shadow,
    backdropFilter: t.backdropBlur ? "blur(18px)" : undefined,
    WebkitBackdropFilter: t.backdropBlur ? "blur(18px)" : undefined,
    ...extra,
  };
}

// ---------------------------------------------------------------------------
// 1. Sticky Responsive ThemeNavbar (Domain-Tailored & Container-Aware)
// ---------------------------------------------------------------------------

export interface ThemeNavbarProps {
  slug: string;
  isStandalone?: boolean;
  brandLabel?: string;
}

export const ThemeNavbar: React.FC<ThemeNavbarProps> = ({
  slug,
  isStandalone = false,
  brandLabel,
}) => {
  const tokens = useMemo(() => resolveThemeDesignSystem(slug), [slug]);
  const domain = useMemo(() => resolveDomainProfile(tokens), [tokens]);
  const { isMobileView, isTabletView } = useViewport();
  const triggerModal = useThemeModalTrigger(slug);
  const [menuOpen, setMenuOpen] = useState(false);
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

  const showInlineNav = !isMobileView && !isTabletView && containerWidth >= 700;
  const displayName = brandLabel || tokens.name;
  const variant = domain.layoutVariant;
  const isFlatBar = variant === "editorial-print" || variant === "atelier-showcase";
  const isBrutal = variant === "brutalist-poster";
  const isTerminal = variant === "command-telemetry";

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 left-0 right-0 z-40 w-full max-w-full ${
        isFlatBar ? "px-0 py-0" : "px-3 sm:px-6 py-2.5 sm:py-3"
      } ${tokens.fontClass}`}
    >
      <div className={`${isFlatBar ? "w-full" : "max-w-7xl mx-auto w-full"} min-w-0`}>
        <div
          style={{
            backgroundColor: tokens.navBg,
            color: tokens.fg,
            borderColor: tokens.border,
            borderWidth: isFlatBar ? "0 0 1px 0" : tokens.borderWidth,
            borderStyle: "solid",
            borderRadius: isFlatBar ? "0px" : `${Math.min(tokens.radiusPx, 16)}px`,
            boxShadow: isFlatBar ? "none" : tokens.shadow,
            backdropFilter: tokens.backdropBlur ? "blur(18px)" : undefined,
            WebkitBackdropFilter: tokens.backdropBlur ? "blur(18px)" : undefined,
          }}
          className={`${
            isFlatBar ? "px-4 sm:px-8 py-3 max-w-7xl mx-auto" : "px-3 sm:px-5 py-2.5"
          } flex items-center justify-between gap-2 sm:gap-4 w-full min-w-0 transition-all`}
        >
          {/* Brand */}
          <a href="#hero" className="flex items-center gap-2 sm:gap-2.5 min-w-0 group">
            {isTerminal ? (
              <span
                style={{ color: tokens.accent }}
                className="font-mono text-xs font-bold flex-shrink-0"
              >
                &gt;_
              </span>
            ) : isFlatBar ? (
              <span
                style={{ backgroundColor: tokens.accent }}
                className="w-2 h-2 flex-shrink-0"
              />
            ) : (
              <div
                style={{
                  backgroundColor: tokens.accent,
                  color: tokens.accentFg,
                  borderRadius: isBrutal ? "0px" : `${Math.min(tokens.radiusPx, 10)}px`,
                  border: isBrutal ? `2px solid ${tokens.fg}` : undefined,
                }}
                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center flex-shrink-0 font-bold text-xs"
              >
                <span className="text-[11px] font-black uppercase">
                  {displayName.slice(0, 2)}
                </span>
              </div>
            )}
            <span
              className={`text-xs sm:text-sm md:text-base truncate ${
                isBrutal
                  ? "font-black uppercase tracking-tight"
                  : isFlatBar
                  ? "font-normal tracking-wide uppercase"
                  : isTerminal
                  ? "font-bold uppercase tracking-wider"
                  : "font-bold tracking-tight"
              }`}
            >
              {displayName}
            </span>
          </a>

          {/* Inline links when space permits */}
          {showInlineNav && (
            <nav className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
              {domain.navLinks.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{ color: tokens.muted }}
                  className={`text-xs hover:opacity-100 opacity-85 transition-opacity whitespace-nowrap ${
                    isBrutal
                      ? "font-black uppercase"
                      : isFlatBar
                      ? "uppercase tracking-widest text-[11px]"
                      : isTerminal
                      ? "font-mono uppercase"
                      : "font-medium"
                  }`}
                >
                  {isFlatBar ? `0${idx + 1} ${link.label}` : isTerminal ? `[${link.label}]` : link.label}
                </a>
              ))}
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {isStandalone && showInlineNav && (
              <a
                href="/"
                style={{
                  borderColor: tokens.border,
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderRadius: isFlatBar || isBrutal || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 10)}px`,
                  color: tokens.fg,
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium hover:opacity-80 transition-opacity whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5" style={{ color: tokens.accent }} />
                <span>Themes</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => triggerModal("connect")}
              style={{
                backgroundColor: tokens.accent,
                color: tokens.accentFg,
                borderRadius: isFlatBar || isBrutal || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 10)}px`,
                border: isBrutal ? `2px solid ${tokens.fg}` : undefined,
                boxShadow: isBrutal ? `2px 2px 0px ${tokens.fg}` : undefined,
              }}
              className={`px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-xs flex items-center gap-1 whitespace-nowrap hover:opacity-90 active:scale-[0.98] transition-all ${
                isBrutal || isTerminal ? "font-black uppercase" : isFlatBar ? "uppercase tracking-wider text-[11px] font-semibold" : "font-semibold"
              }`}
            >
              <span>{domain.navCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {!showInlineNav && (
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                style={{
                  borderColor: tokens.border,
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderRadius: isFlatBar || isBrutal || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 10)}px`,
                  color: tokens.fg,
                }}
                className="inline-flex p-1.5 sm:p-2 flex-shrink-0 hover:opacity-80 transition-opacity"
                aria-label="Toggle theme navigation"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Compact / Mobile Dropdown */}
        {menuOpen && !showInlineNav && (
          <div
            style={cardStyle(tokens, {
              backgroundColor: tokens.isDark ? "#0d111a" : "#ffffff",
              marginTop: "6px",
              marginLeft: isFlatBar ? "12px" : undefined,
              marginRight: isFlatBar ? "12px" : undefined,
            })}
            className="p-3 flex flex-col gap-1.5"
          >
            {domain.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: tokens.fg,
                  borderRadius: `${Math.min(tokens.radiusPx, 8)}px`,
                }}
                className="px-3 py-2 text-xs font-medium hover:opacity-75 transition-opacity"
              >
                {link.label}
              </a>
            ))}
            {isStandalone && (
              <a
                href="/"
                style={{ color: tokens.accent }}
                className="px-3 py-2 text-xs font-semibold flex items-center justify-between"
              >
                <span>Back to Themes</span>
                <Compass className="w-3.5 h-3.5" />
              </a>
            )}
            <div
              style={{ borderColor: tokens.border, color: tokens.muted }}
              className="pt-2 mt-1 border-t flex items-center gap-2 text-[11px] px-3"
            >
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" style={{ color: tokens.accent }} />
              <span className="truncate">{domain.specimenStatus}</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// ---------------------------------------------------------------------------
// 2. Domain-Matched Multi-Section Suite (6 Visually Distinct Layout Grammars)
// ---------------------------------------------------------------------------

export interface ThemeEcosystemSuiteProps {
  slug: string;
  footerNote?: string;
}

const FEATURE_ICONS = [Layers, Palette, Type, Grid, Sliders, Shield];

export const ThemeEcosystemSuite: React.FC<ThemeEcosystemSuiteProps> = ({
  slug,
  footerNote,
}) => {
  const tokens = useMemo(() => resolveThemeDesignSystem(slug), [slug]);
  const domain: DomainProfile = useMemo(() => resolveDomainProfile(tokens), [tokens]);
  const { isMobileView, isTabletView } = useViewport();

  const [studioTab, setStudioTab] = useState<0 | 1 | 2>(0);
  const [c0, setC0] = useState<number>(domain.controls[0].defaultVal);
  const [c1, setC1] = useState<number>(domain.controls[1].defaultVal);
  const [c2, setC2] = useState<number>(domain.controls[2].defaultVal);
  const [activeAccent, setActiveAccent] = useState<string>(tokens.accent);
  const [copiedSpec, setCopiedSpec] = useState(false);

  const [featureCat, setFeatureCat] = useState<string>("all");
  const [billingCycle, setBillingCycle] = useState<0 | 1>(1);
  const [email, setEmail] = useState("");
  const [ctaSubmitted, setCtaSubmitted] = useState(false);

  const [activeModal, setActiveModal] = useState<ModalType | null>(null);
  const [sessionId, setSessionId] = useState("");
  const [modalStatus, setModalStatus] = useState<"idle" | "syncing" | "ready">("idle");

  useEffect(() => {
    setC0(domain.controls[0].defaultVal);
    setC1(domain.controls[1].defaultVal);
    setC2(domain.controls[2].defaultVal);
    setActiveAccent(tokens.accent);
    setFeatureCat("all");
    setStudioTab(0);
  }, [tokens, domain]);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ slug: string; type: ModalType }>).detail;
      if (!detail || detail.slug === slug) {
        setModalStatus("idle");
        setActiveModal(detail?.type ?? "connect");
      }
    };
    window.addEventListener(THEME_MODAL_EVENT, onOpen);
    return () => window.removeEventListener(THEME_MODAL_EVENT, onOpen);
  }, [slug]);

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeModal]);

  const specOutput = `${domain.exportHeader}
theme: "${tokens.name}" (${tokens.slug})
category: "${tokens.category}"
${domain.controls[0].label.toLowerCase().replace(/\s+/g, "_")}: ${c0}${domain.controls[0].unit}
${domain.controls[1].label.toLowerCase().replace(/\s+/g, "_")}: ${c1}${domain.controls[1].unit}
${domain.controls[2].label.toLowerCase().replace(/\s+/g, "_")}: ${c2}${domain.controls[2].unit}
primary_accent: ${activeAccent}
ground_palette: [${tokens.palette.join(", ")}]`;

  const copySpec = () => {
    try {
      navigator.clipboard?.writeText(specOutput)?.catch(() => {});
    } catch {
      /* ignore clipboard error */
    }
    setCopiedSpec(true);
    setTimeout(() => setCopiedSpec(false), 1800);
  };

  const visibleCards =
    featureCat === "all" ? domain.cards : domain.cards.filter((c) => c.category === featureCat);

  const handleCtaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setCtaSubmitted(true);
    setTimeout(() => {
      setModalStatus("idle");
      setActiveModal("connect");
    }, 500);
  };

  const handleModalConnect = (e: React.FormEvent) => {
    e.preventDefault();
    setModalStatus("syncing");
    setTimeout(() => {
      setModalStatus("ready");
      setTimeout(() => setActiveModal(null), 900);
    }, 500);
  };

  const singleCol = isMobileView;
  const twoCol = isMobileView ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2";
  const threeCol = singleCol
    ? "grid-cols-1"
    : isTabletView
    ? "grid-cols-2"
    : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  const v = domain.layoutVariant;
  const isEditorial = v === "editorial-print";
  const isTerminal = v === "command-telemetry";
  const isBrutal = v === "brutalist-poster";
  const isAtelier = v === "atelier-showcase";

  const controlValues = [
    { spec: domain.controls[0], val: c0, set: setC0 },
    { spec: domain.controls[1], val: c1, set: setC1 },
    { spec: domain.controls[2], val: c2, set: setC2 },
  ];

  return (
    <div
      className={`w-full max-w-full px-3 sm:px-6 pb-12 pt-8 sm:pt-12 space-y-12 sm:space-y-20 text-left overflow-x-clip ${tokens.fontClass}`}
      style={{ color: tokens.fg }}
    >
      {/* ------------------------------------------------------------------- */}
      {/* 1. DOMAIN INTERACTIVE WORKBENCH (#studio)                           */}
      {/* ------------------------------------------------------------------- */}
      <section id="studio" className="max-w-7xl mx-auto w-full min-w-0">
        <div
          style={
            isEditorial
              ? { borderColor: tokens.border, borderTopWidth: "2px", borderBottomWidth: "1px", borderStyle: "solid" }
              : cardStyle(tokens)
          }
          className={`${isEditorial ? "py-6 sm:py-8 px-1" : singleCol ? "p-4" : "p-5 sm:p-8"} space-y-6 w-full min-w-0`}
        >
          <div
            style={{ borderColor: tokens.border }}
            className={`flex gap-4 pb-5 border-b ${
              singleCol ? "flex-col items-start" : "flex-col sm:flex-row sm:items-center justify-between"
            }`}
          >
            <div className="space-y-1 min-w-0 w-full">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 flex-shrink-0"
                  style={{
                    backgroundColor: activeAccent,
                    borderRadius: isBrutal || isEditorial || isTerminal ? "0px" : "999px",
                  }}
                />
                <span
                  className="text-[10px] font-mono uppercase tracking-widest truncate"
                  style={{ color: activeAccent }}
                >
                  {domain.studioEyebrow}
                </span>
              </div>
              <h2
                className={`${singleCol ? "text-lg" : "text-lg sm:text-2xl"} tracking-tight break-words ${
                  isBrutal ? "font-black uppercase" : isEditorial || isAtelier ? "font-normal" : "font-bold"
                }`}
              >
                {domain.studioTitle}
              </h2>
              <p style={{ color: tokens.muted }} className="text-xs sm:text-sm">
                {domain.studioSubtitle}
              </p>
            </div>

            <div
              style={{
                backgroundColor: isEditorial ? "transparent" : tokens.surfaceAlt,
                borderColor: tokens.border,
                borderWidth: "1px",
                borderStyle: "solid",
                borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 12)}px`,
              }}
              className="inline-flex flex-wrap max-w-full p-1 gap-1 self-start sm:self-auto"
            >
              {domain.studioTabs.map((label, idx) => {
                const active = studioTab === idx;
                const Icon = idx === 0 ? Eye : idx === 1 ? Cpu : Layers;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStudioTab(idx as 0 | 1 | 2)}
                    style={{
                      backgroundColor: active ? activeAccent : "transparent",
                      color: active ? tokens.accentFg : tokens.muted,
                      borderRadius: isBrutal || isEditorial || isTerminal ? "0px" : `${Math.min(tokens.radiusPx, 8)}px`,
                    }}
                    className="px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 transition-all whitespace-nowrap"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`grid gap-6 items-start ${singleCol ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            {/* Domain Controls */}
            <div
              style={{
                backgroundColor: tokens.surfaceAlt,
                borderColor: tokens.border,
                borderWidth: "1px",
                borderStyle: "solid",
                borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 14)}px`,
              }}
              className={`${singleCol ? "w-full min-w-0" : "lg:col-span-4 min-w-0"} p-4 sm:p-5 space-y-5`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ color: activeAccent }}
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Parameters</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setC0(domain.controls[0].defaultVal);
                    setC1(domain.controls[1].defaultVal);
                    setC2(domain.controls[2].defaultVal);
                    setActiveAccent(tokens.accent);
                  }}
                  style={{ color: tokens.muted }}
                  className="text-[11px] flex items-center gap-1 hover:opacity-100 opacity-80 whitespace-nowrap"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {controlValues.map(({ spec, val, set }) => (
                <div key={spec.label}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span>{spec.label}</span>
                    <span className="font-mono font-semibold" style={{ color: activeAccent }}>
                      {val} {spec.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={spec.min}
                    max={spec.max}
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    style={{ accentColor: activeAccent }}
                    className="w-full cursor-pointer"
                  />
                </div>
              ))}

              <div>
                <div className="text-xs mb-2">Palette Accent</div>
                <div className="flex flex-wrap gap-2">
                  {tokens.palette.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setActiveAccent(hex)}
                      title={hex}
                      style={{
                        backgroundColor: hex,
                        borderColor: activeAccent === hex ? tokens.fg : tokens.border,
                        borderWidth: activeAccent === hex ? "2px" : "1px",
                        borderStyle: "solid",
                        borderRadius: isBrutal || isEditorial ? "0px" : "6px",
                      }}
                      className="w-7 h-7 transition-transform hover:scale-110"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Domain Interactive Panel */}
            <div className={singleCol ? "w-full min-w-0" : "lg:col-span-8 min-w-0"}>
              {studioTab === 0 && (
                <div
                  style={{
                    backgroundColor: tokens.bg,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${tokens.radiusPx}px`,
                  }}
                  className={`${singleCol ? "p-4 min-h-[240px]" : "p-6 sm:p-10 min-h-[290px]"} flex items-center justify-center relative overflow-hidden`}
                >
                  <div
                    style={{
                      backgroundColor: tokens.surface,
                      color: tokens.fg,
                      borderColor: activeAccent,
                      borderWidth: isBrutal ? "3px" : tokens.borderWidth,
                      borderStyle: "solid",
                      borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${tokens.radiusPx}px`,
                      boxShadow: isBrutal
                        ? `6px 6px 0px ${tokens.fg}`
                        : isEditorial
                        ? "none"
                        : tokens.shadow,
                      backdropFilter: tokens.backdropBlur ? "blur(16px)" : undefined,
                    }}
                    className="w-full max-w-lg p-5 sm:p-6 space-y-4 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          style={{
                            backgroundColor: activeAccent,
                            color: tokens.accentFg,
                            borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "8px",
                          }}
                          className="w-9 h-9 flex items-center justify-center flex-shrink-0 font-bold text-xs"
                        >
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">{tokens.name}</div>
                          <div style={{ color: tokens.muted }} className="text-[11px] font-mono truncate">
                            {domain.controls[0].label}: {c0}{domain.controls[0].unit} · {domain.controls[1].label}: {c1}{domain.controls[1].unit}
                          </div>
                        </div>
                      </div>
                      <span
                        style={{
                          borderColor: activeAccent,
                          color: activeAccent,
                          borderWidth: "1px",
                          borderStyle: "solid",
                          borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "999px",
                        }}
                        className="px-2 py-0.5 text-[10px] font-mono uppercase flex-shrink-0 whitespace-nowrap"
                      >
                        {domain.specimenStatus}
                      </span>
                    </div>

                    <p style={{ color: tokens.muted }} className="text-xs sm:text-sm leading-relaxed">
                      {tokens.lede}
                    </p>

                    <div
                      style={{ borderColor: tokens.border }}
                      className="pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <span style={{ color: tokens.muted }} className="font-mono text-[11px]">
                        {domain.specimenFooterLabel}
                      </span>
                      <button
                        type="button"
                        onClick={copySpec}
                        style={{
                          backgroundColor: activeAccent,
                          color: tokens.accentFg,
                          borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "8px",
                        }}
                        className="px-3 py-1 text-xs font-semibold flex items-center gap-1.5 flex-shrink-0 whitespace-nowrap"
                      >
                        {copiedSpec ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedSpec ? "Copied" : "Copy Spec"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {studioTab === 1 && (
                <div
                  style={{
                    backgroundColor: tokens.surfaceAlt,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${tokens.radiusPx}px`,
                  }}
                  className="p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold">{domain.metricsEyebrow}</span>
                    <span className="text-xs font-mono" style={{ color: activeAccent }}>
                      {domain.specimenStatus}
                    </span>
                  </div>
                  <div className={`grid gap-3 ${singleCol ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
                    {domain.statTiles.slice(0, 3).map((m) => (
                      <div
                        key={m.label}
                        style={cardStyle(tokens, {
                          borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "10px",
                        })}
                        className="p-3.5"
                      >
                        <div style={{ color: tokens.muted }} className="text-[11px]">{m.label}</div>
                        <div className="text-base font-bold font-mono mt-1">{m.value}</div>
                        <div className="text-[10px] font-mono mt-0.5" style={{ color: activeAccent }}>{m.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {studioTab === 2 && (
                <div
                  style={{
                    backgroundColor: tokens.surfaceAlt,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${tokens.radiusPx}px`,
                  }}
                  className="p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider" style={{ color: activeAccent }}>
                      {domain.studioTabs[2]}
                    </span>
                    <button
                      type="button"
                      onClick={copySpec}
                      style={{
                        borderColor: tokens.border,
                        borderWidth: "1px",
                        borderStyle: "solid",
                        borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "8px",
                      }}
                      className="px-3 py-1 text-xs font-medium flex items-center gap-1.5 flex-shrink-0 whitespace-nowrap"
                    >
                      {copiedSpec ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedSpec ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <pre
                    style={{
                      backgroundColor: tokens.bg,
                      color: tokens.fg,
                      borderColor: tokens.border,
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "10px",
                    }}
                    className="p-4 font-mono text-xs overflow-x-auto leading-relaxed"
                  >
                    {specOutput}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 2. DOMAIN CATALOG / INDEX / PRIMITIVES (#features)                  */}
      {/* ------------------------------------------------------------------- */}
      <section id="features" className="max-w-7xl mx-auto w-full space-y-8 min-w-0">
        <div
          className={`${
            isEditorial || isTerminal ? "text-left" : "text-center mx-auto"
          } max-w-3xl space-y-3`}
        >
          <span
            className="text-xs font-mono uppercase tracking-widest block"
            style={{ color: activeAccent }}
          >
            {domain.featuresEyebrow}
          </span>
          <h2
            className={`text-2xl sm:text-4xl tracking-tight ${
              isBrutal ? "font-black uppercase" : isEditorial || isAtelier ? "font-normal" : "font-extrabold"
            }`}
          >
            {domain.featuresTitle}
          </h2>
          <p style={{ color: tokens.muted }} className="text-xs sm:text-base leading-relaxed">
            {domain.featuresSubtitle}
          </p>

          <div
            style={{
              backgroundColor: isEditorial ? "transparent" : tokens.surfaceAlt,
              borderColor: tokens.border,
              borderWidth: isEditorial ? "0 0 1px 0" : "1px",
              borderStyle: "solid",
              borderRadius: isBrutal || isEditorial || isTerminal ? "0px" : `${Math.min(tokens.radiusPx, 14)}px`,
            }}
            className={`mt-4 inline-flex flex-wrap max-w-full p-1 gap-1 ${
              isEditorial || isTerminal ? "justify-start" : "justify-center"
            }`}
          >
            {domain.featureCategories.map((cat) => {
              const active = featureCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFeatureCat(cat.id)}
                  style={{
                    backgroundColor: active ? activeAccent : "transparent",
                    color: active ? tokens.accentFg : tokens.muted,
                    borderRadius: isBrutal || isEditorial || isTerminal ? "0px" : `${Math.min(tokens.radiusPx, 10)}px`,
                  }}
                  className="px-3.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap"
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Distinct Layouts per Archetype! */}
        {isEditorial ? (
          /* Editorial / Minimal / Swiss: Numbered 2-column Index List with hairline rules */
          <div style={{ borderColor: tokens.border }} className="border-t">
            {visibleCards.map((item, idx) => (
              <div
                key={item.id}
                style={{ borderColor: tokens.border }}
                className={`py-5 border-b grid gap-4 items-baseline ${
                  singleCol ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"
                }`}
              >
                <div className="md:col-span-4 flex items-baseline gap-3 min-w-0">
                  <span className="font-mono text-xs font-bold" style={{ color: activeAccent }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base sm:text-lg font-medium tracking-tight">{item.title}</h3>
                </div>
                <p style={{ color: tokens.muted }} className="md:col-span-6 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
                <div className="md:col-span-2 md:text-right font-mono text-xs" style={{ color: activeAccent }}>
                  {item.metric}
                </div>
              </div>
            ))}
          </div>
        ) : isTerminal ? (
          /* Terminal / Cyber / Finance / Medical: Tabular Diagnostic Rows */
          <div
            style={{ borderColor: tokens.border, backgroundColor: tokens.surface }}
            className="border overflow-x-auto"
          >
            {visibleCards.map((item, idx) => (
              <div
                key={item.id}
                style={{ borderColor: tokens.border }}
                className={`p-4 border-b last:border-b-0 grid gap-3 items-center ${
                  singleCol ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"
                }`}
              >
                <div className="md:col-span-3 flex items-center gap-2.5 min-w-0">
                  <span className="text-[11px] font-mono px-1.5 py-0.5" style={{ backgroundColor: activeAccent, color: tokens.accentFg }}>
                    0x0{idx + 1}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider truncate">{item.title}</span>
                </div>
                <p style={{ color: tokens.muted }} className="md:col-span-6 text-xs leading-relaxed">
                  {item.desc}
                </p>
                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-[11px] font-mono">
                  <span style={{ color: tokens.muted }}>{item.badge}</span>
                  <span className="font-bold" style={{ color: activeAccent }}>{item.metric}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Atelier / Brutalist / Tactile / Spatial: Distinctly styled 3-col cards */
          <div className={`grid gap-5 ${threeCol}`}>
            {visibleCards.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <div
                  key={feat.id}
                  style={cardStyle(tokens, {
                    boxShadow: isBrutal ? `5px 5px 0px ${tokens.fg}` : tokens.shadow,
                  })}
                  className="p-6 flex flex-col justify-between transition-transform hover:-translate-y-0.5 min-w-0"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      {isBrutal ? (
                        <span
                          style={{ backgroundColor: activeAccent, color: tokens.accentFg, border: `2px solid ${tokens.fg}` }}
                          className="px-2 py-1 text-xs font-black uppercase"
                        >
                          NO. 0{idx + 1}
                        </span>
                      ) : isAtelier ? (
                        <span style={{ color: activeAccent }} className="text-[11px] font-mono uppercase tracking-[0.25em]">
                          PLATE 0{idx + 1}
                        </span>
                      ) : (
                        <div
                          style={{
                            backgroundColor: tokens.surfaceAlt,
                            borderColor: tokens.border,
                            borderWidth: "1px",
                            borderStyle: "solid",
                            borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
                            color: activeAccent,
                          }}
                          className="w-10 h-10 flex items-center justify-center"
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                      )}
                      <span
                        style={{
                          borderColor: tokens.border,
                          borderWidth: "1px",
                          borderStyle: "solid",
                          color: tokens.muted,
                          borderRadius: isBrutal || isAtelier ? "0px" : "999px",
                        }}
                        className="text-[10px] font-mono uppercase px-2.5 py-0.5 whitespace-nowrap"
                      >
                        {feat.badge}
                      </span>
                    </div>
                    <h3 className={`text-base sm:text-lg tracking-tight ${isBrutal ? "font-black uppercase" : isAtelier ? "font-normal" : "font-bold"}`}>
                      {feat.title}
                    </h3>
                    <p style={{ color: tokens.muted }} className="mt-2 text-xs sm:text-sm leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>

                  <div
                    style={{ borderColor: tokens.border }}
                    className="mt-5 pt-3 border-t flex items-center justify-between text-[11px] font-mono"
                  >
                    <span style={{ color: tokens.muted }}>{domain.featuresEyebrow}</span>
                    <span className="font-semibold" style={{ color: activeAccent }}>
                      {feat.metric}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 3. DOMAIN BENCHMARKS & TELEMETRY (#metrics)                         */}
      {/* ------------------------------------------------------------------- */}
      <section id="metrics" className="max-w-7xl mx-auto w-full min-w-0">
        <div
          style={
            isEditorial
              ? { borderColor: tokens.border, borderTopWidth: "2px", borderBottomWidth: "1px", borderStyle: "solid" }
              : cardStyle(tokens)
          }
          className={`${isEditorial ? "py-8 px-1" : singleCol ? "p-4" : "p-6 sm:p-10"} w-full min-w-0`}
        >
          <div className={`grid gap-8 items-center ${singleCol ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            <div className={`${singleCol ? "w-full min-w-0" : "lg:col-span-5 min-w-0"} space-y-4`}>
              <span
                className="text-xs font-mono uppercase tracking-widest block"
                style={{ color: activeAccent }}
              >
                {domain.metricsEyebrow}
              </span>
              <h2
                className={`text-2xl sm:text-3xl tracking-tight leading-tight ${
                  isBrutal ? "font-black uppercase" : isEditorial || isAtelier ? "font-normal" : "font-extrabold"
                }`}
              >
                {domain.metricsTitle}
              </h2>
              <p style={{ color: tokens.muted }} className="text-xs sm:text-sm leading-relaxed">
                {domain.metricsSummary}
              </p>

              <div className="pt-2 space-y-2 text-xs">
                {domain.checklist.map((line) => (
                  <div key={line} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: activeAccent }} />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${singleCol ? "w-full min-w-0" : "lg:col-span-7 min-w-0"} grid ${twoCol} gap-4`}>
              {domain.statTiles.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    backgroundColor: isEditorial ? "transparent" : tokens.surfaceAlt,
                    borderColor: tokens.border,
                    borderWidth: isBrutal ? "2px" : "1px",
                    borderStyle: "solid",
                    borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 14)}px`,
                    boxShadow: isBrutal ? `3px 3px 0px ${tokens.fg}` : undefined,
                  }}
                  className="p-5"
                >
                  <div className="text-2xl sm:text-3xl font-black font-mono" style={{ color: activeAccent }}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold mt-1">{stat.label}</div>
                  <div style={{ color: tokens.muted }} className="text-[11px] font-mono mt-0.5">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 4. DOMAIN EDITIONS / RESERVATIONS / ACCESS (#tiers)                 */}
      {/* ------------------------------------------------------------------- */}
      <section id="tiers" className="max-w-7xl mx-auto w-full space-y-10 min-w-0">
        <div className={`${isEditorial || isTerminal ? "text-left" : "text-center mx-auto"} max-w-2xl space-y-3`}>
          <span className="text-xs font-mono uppercase tracking-widest block" style={{ color: activeAccent }}>
            {domain.tiersEyebrow}
          </span>
          <h2
            className={`text-2xl sm:text-4xl tracking-tight ${
              isBrutal ? "font-black uppercase" : isEditorial || isAtelier ? "font-normal" : "font-extrabold"
            }`}
          >
            {domain.tiersTitle}
          </h2>
          <p style={{ color: tokens.muted }} className="text-xs sm:text-sm">
            {domain.tiersSubtitle}
          </p>

          <div
            style={{
              backgroundColor: tokens.surfaceAlt,
              borderColor: tokens.border,
              borderWidth: "1px",
              borderStyle: "solid",
              borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 14)}px`,
            }}
            className="mt-4 inline-flex flex-wrap justify-center max-w-full items-center gap-1 p-1"
          >
            {domain.cadenceLabels.map((label, idx) => {
              const active = billingCycle === idx;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setBillingCycle(idx as 0 | 1)}
                  style={{
                    backgroundColor: active ? activeAccent : "transparent",
                    color: active ? tokens.accentFg : tokens.muted,
                    borderRadius: isBrutal || isEditorial || isTerminal ? "0px" : `${Math.min(tokens.radiusPx, 10)}px`,
                  }}
                  className="px-3.5 py-1.5 text-xs font-medium flex items-center gap-1.5 transition-all whitespace-nowrap"
                >
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`grid gap-6 items-stretch ${threeCol}`}>
          {domain.tiers.map((tier) => (
            <div
              key={tier.name}
              style={cardStyle(tokens, {
                borderColor: tier.popular ? activeAccent : tokens.border,
                borderWidth: tier.popular ? "2px" : tokens.borderWidth,
                boxShadow: isBrutal ? `6px 6px 0px ${tier.popular ? activeAccent : tokens.fg}` : tokens.shadow,
              })}
              className="p-6 sm:p-7 flex flex-col justify-between relative min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`text-lg tracking-tight ${isBrutal ? "font-black uppercase" : isAtelier || isEditorial ? "font-normal" : "font-bold"}`}>
                    {tier.name}
                  </h3>
                  <span
                    style={{
                      backgroundColor: tier.popular ? activeAccent : tokens.surfaceAlt,
                      color: tier.popular ? tokens.accentFg : tokens.muted,
                      borderRadius: isBrutal || isEditorial || isTerminal ? "0px" : `${Math.min(tokens.radiusPx, 6)}px`,
                    }}
                    className="text-[10px] font-mono uppercase px-2 py-0.5 flex-shrink-0 whitespace-nowrap"
                  >
                    {tier.badge}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-black font-mono">
                    {billingCycle === 0 ? tier.priceMonthly : tier.priceAnnual}
                  </span>
                  <span style={{ color: tokens.muted }} className="text-xs font-mono">
                    /{tier.period}
                  </span>
                </div>

                <p style={{ color: tokens.muted }} className="mt-2.5 text-xs leading-relaxed">
                  {tier.desc}
                </p>

                <div style={{ borderColor: tokens.border }} className="my-5 pt-5 border-t space-y-2.5">
                  {tier.items.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs">
                      <Check className="w-3.5 h-3.5 flex-shrink-0" style={{ color: activeAccent }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setModalStatus("idle");
                  setActiveModal("tier");
                }}
                style={{
                  backgroundColor: tier.popular ? activeAccent : tokens.surfaceAlt,
                  color: tier.popular ? tokens.accentFg : tokens.fg,
                  borderColor: tokens.border,
                  borderWidth: tier.popular ? "0px" : "1px",
                  borderStyle: "solid",
                  borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 10)}px`,
                }}
                className="w-full py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 5. CLOSING DOMAIN CTA (#cta)                                        */}
      {/* ------------------------------------------------------------------- */}
      <section id="cta" className="max-w-7xl mx-auto w-full min-w-0">
        <div
          style={cardStyle(tokens)}
          className={`${singleCol ? "p-5" : "p-6 sm:p-12"} text-center space-y-5 w-full min-w-0`}
        >
          <div className="max-w-2xl mx-auto space-y-4">
            <span
              style={{
                borderColor: tokens.border,
                borderWidth: "1px",
                borderStyle: "solid",
                color: activeAccent,
                borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "999px",
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono uppercase"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{domain.ctaBadge}</span>
            </span>

            <h2
              className={`text-2xl sm:text-4xl tracking-tight ${
                isBrutal ? "font-black uppercase" : isEditorial || isAtelier ? "font-normal" : "font-black"
              }`}
            >
              {domain.ctaTitle}
            </h2>
            <p style={{ color: tokens.muted }} className="text-xs sm:text-sm leading-relaxed">
              {domain.ctaSubtitle}
            </p>

            <form
              onSubmit={handleCtaSubmit}
              className={`max-w-md mx-auto flex gap-2 pt-2 ${singleCol ? "flex-col" : "flex-col sm:flex-row"}`}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={domain.ctaPlaceholder}
                style={{
                  backgroundColor: tokens.bg,
                  color: tokens.fg,
                  borderColor: tokens.border,
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 10)}px`,
                }}
                className="flex-1 min-w-0 px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none placeholder:opacity-60"
              />
              <button
                type="submit"
                style={{
                  backgroundColor: activeAccent,
                  color: tokens.accentFg,
                  borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : `${Math.min(tokens.radiusPx, 10)}px`,
                }}
                className="px-5 py-2.5 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 flex-shrink-0 hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <span>{ctaSubmitted ? "Confirmed" : domain.ctaButton}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 6. STRUCTURED MULTI-COLUMN FOOTER                                   */}
      {/* ------------------------------------------------------------------- */}
      <footer className="max-w-7xl mx-auto w-full pt-2 min-w-0">
        <div
          style={
            isEditorial
              ? { borderColor: tokens.border, borderTopWidth: "2px", borderStyle: "solid" }
              : cardStyle(tokens)
          }
          className={`${isEditorial ? "py-8 px-1" : singleCol ? "p-5" : "p-6 sm:p-10"} space-y-8 w-full min-w-0`}
        >
          <div
            className={`grid gap-8 pb-6 border-b ${singleCol ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"}`}
            style={{ borderColor: tokens.border }}
          >
            <div className={singleCol ? "" : "md:col-span-5 space-y-3"}>
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: activeAccent,
                    color: tokens.accentFg,
                    borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "8px",
                  }}
                  className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span className="font-bold text-sm sm:text-base">{tokens.name}</span>
              </div>
              <p style={{ color: tokens.muted }} className="text-xs leading-relaxed max-w-sm mt-2">
                {domain.footerSummary}
              </p>
            </div>

            <div className={singleCol ? "space-y-2" : "md:col-span-2 space-y-2"}>
              <div className="text-xs font-bold uppercase tracking-wider">{domain.footerCol1Title}</div>
              <ul style={{ color: tokens.muted }} className="space-y-1.5 text-xs">
                <li><a href="#hero" className="hover:underline">Overview</a></li>
                {domain.navLinks.slice(0, 3).map((l) => (
                  <li key={l.label}><a href={l.href} className="hover:underline">{l.label}</a></li>
                ))}
              </ul>
            </div>

            <div className={singleCol ? "space-y-2" : "md:col-span-2 space-y-2"}>
              <div className="text-xs font-bold uppercase tracking-wider">{domain.footerCol2Title}</div>
              <ul style={{ color: tokens.muted }} className="space-y-1.5 text-xs">
                <li><a href="#tiers" className="hover:underline">{domain.navLinks[3]?.label ?? "Editions"}</a></li>
                <li><span>{domain.specimenStatus}</span></li>
                <li><span>{tokens.category}</span></li>
              </ul>
            </div>

            <div className={singleCol ? "space-y-2" : "md:col-span-3 space-y-2"}>
              <div className="text-xs font-bold uppercase tracking-wider">Appository</div>
              <p style={{ color: tokens.muted }} className="text-xs leading-relaxed">
                Part of the open-source multi-theme architecture catalogue.
              </p>
              <a
                href="/"
                style={{ color: activeAccent }}
                className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
              >
                <span>Browse All Themes</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div
            style={{ color: tokens.muted }}
            className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono"
          >
            <span>{footerNote || `© ${new Date().getFullYear()} · ${tokens.name}`}</span>
            <span>{tokens.category}</span>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------- */}
      {/* 7. ACCESSIBLE DOMAIN MODAL                                          */}
      {/* ------------------------------------------------------------------- */}
      {activeModal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActiveModal(null)}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          <div
            style={cardStyle(tokens, {
              backgroundColor: tokens.isDark ? "#0e131e" : "#ffffff",
            })}
            className="relative z-10 w-full max-w-md p-6 space-y-4 text-left"
          >
            <div style={{ borderColor: tokens.border }} className="flex items-center justify-between pb-3 border-b">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold truncate">
                  {domain.modalTitle}
                </h3>
                <p style={{ color: tokens.muted }} className="text-[11px] font-mono truncate">
                  {tokens.category} · {domain.specimenStatus}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                style={{ color: tokens.muted }}
                className="p-1.5 hover:opacity-100 opacity-75"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleModalConnect} className="space-y-3">
              <div>
                <label className="block text-xs font-medium mb-1">{domain.modalInputLabel}</label>
                <input
                  type="text"
                  value={sessionId}
                  onChange={(e) => setSessionId(e.target.value)}
                  placeholder={domain.modalPlaceholder}
                  style={{
                    backgroundColor: tokens.bg,
                    color: tokens.fg,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "8px",
                  }}
                  className="w-full px-3 py-2 text-xs font-mono focus:outline-none"
                />
              </div>

              <div
                style={{
                  backgroundColor: tokens.surfaceAlt,
                  borderColor: tokens.border,
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "8px",
                  color: activeAccent,
                }}
                className="p-3 text-[11px] font-mono flex items-center gap-2"
              >
                <Terminal className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{domain.specimenFooterLabel}</span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  style={{
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "8px",
                  }}
                  className="px-3.5 py-1.5 text-xs font-medium whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    backgroundColor: activeAccent,
                    color: tokens.accentFg,
                    borderRadius: isBrutal || isEditorial || isTerminal ? "2px" : "8px",
                  }}
                  className="px-4 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                >
                  {modalStatus === "syncing"
                    ? "Confirming..."
                    : modalStatus === "ready"
                    ? "Confirmed"
                    : domain.navCta}
                  {modalStatus === "ready" ? <Check className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
