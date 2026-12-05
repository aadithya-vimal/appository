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
// 1. Sticky Responsive ThemeNavbar (Zero-Overflow, Container-Aware)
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

  const navLinks = [
    { label: "Studio", href: "#studio" },
    { label: "Primitives", href: "#features" },
    { label: "Metrics", href: "#metrics" },
    { label: "Editions", href: "#tiers" },
  ];

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 left-0 right-0 z-40 w-full max-w-full px-3 sm:px-6 py-2.5 sm:py-3 ${tokens.fontClass}`}
    >
      <div className="max-w-7xl mx-auto w-full min-w-0">
        <div
          style={{
            backgroundColor: tokens.navBg,
            color: tokens.fg,
            borderColor: tokens.border,
            borderWidth: tokens.borderWidth,
            borderStyle: "solid",
            borderRadius: `${Math.min(tokens.radiusPx, 16)}px`,
            boxShadow: tokens.shadow,
            backdropFilter: tokens.backdropBlur ? "blur(18px)" : undefined,
            WebkitBackdropFilter: tokens.backdropBlur ? "blur(18px)" : undefined,
          }}
          className="px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 sm:gap-4 w-full min-w-0 transition-all"
        >
          {/* Brand */}
          <a href="#hero" className="flex items-center gap-2 sm:gap-2.5 min-w-0 group">
            <div
              style={{
                backgroundColor: tokens.accent,
                color: tokens.accentFg,
                borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
              }}
              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center flex-shrink-0 font-bold text-xs shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <span className="font-bold text-xs sm:text-sm md:text-base tracking-tight truncate">
              {displayName}
            </span>
          </a>

          {/* Inline links when space permits */}
          {showInlineNav && (
            <nav className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{ color: tokens.muted }}
                  className="text-xs font-medium hover:opacity-100 opacity-85 transition-opacity whitespace-nowrap"
                >
                  {link.label}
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
                  borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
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
                borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
              }}
              className="px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-xs font-semibold flex items-center gap-1 whitespace-nowrap hover:opacity-90 active:scale-[0.98] transition-all"
            >
              <span>Connect</span>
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
                  borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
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
              marginTop: "8px",
            })}
            className="p-3 flex flex-col gap-1.5"
          >
            {navLinks.map((link) => (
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
              <span className="truncate">{tokens.styleLabel} · {tokens.contrast}:1</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// ---------------------------------------------------------------------------
// 2. Full Multi-Section Theme Ecosystem Suite (Studio, Features, Metrics, Tiers, CTA, Footer, Modal)
// ---------------------------------------------------------------------------

export interface ThemeEcosystemSuiteProps {
  slug: string;
  footerNote?: string;
}

export const ThemeEcosystemSuite: React.FC<ThemeEcosystemSuiteProps> = ({
  slug,
  footerNote,
}) => {
  const tokens = useMemo(() => resolveThemeDesignSystem(slug), [slug]);
  const { isMobileView, isTabletView } = useViewport();

  // Interactive Studio State
  const [studioTab, setStudioTab] = useState<"specimen" | "telemetry" | "tokens">("specimen");
  const [radiusVal, setRadiusVal] = useState<number>(tokens.radiusPx);
  const [borderVal, setBorderVal] = useState<number>(tokens.archetype === "brutalist" ? 2 : 1);
  const [depthVal, setDepthVal] = useState<number>(tokens.archetype === "editorial" || tokens.archetype === "swiss" ? 15 : 65);
  const [activeAccent, setActiveAccent] = useState<string>(tokens.accent);
  const [copiedCss, setCopiedCss] = useState(false);

  // Features Filter State
  const [featureCat, setFeatureCat] = useState<"all" | "surface" | "typography" | "layout" | "interaction">("all");

  // Pricing Billing Cycle
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  // CTA Form State
  const [email, setEmail] = useState("");
  const [ctaSubmitted, setCtaSubmitted] = useState(false);

  // Modal State (receives triggers from ThemeNavbar + Tier buttons + CTA)
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);
  const [sessionId, setSessionId] = useState("");
  const [modalStatus, setModalStatus] = useState<"idle" | "syncing" | "ready">("idle");

  // Reset controls if slug changes
  useEffect(() => {
    setRadiusVal(tokens.radiusPx);
    setBorderVal(tokens.archetype === "brutalist" ? 2 : 1);
    setDepthVal(tokens.archetype === "editorial" || tokens.archetype === "swiss" ? 15 : 65);
    setActiveAccent(tokens.accent);
  }, [tokens]);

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

  const cssOutput = `:root[data-theme="${tokens.slug}"] {
  --bg: ${tokens.bg};
  --surface: ${tokens.surface};
  --fg: ${tokens.fg};
  --accent: ${activeAccent};
  --radius: ${radiusVal}px;
  --border-width: ${borderVal}px;
  --depth-intensity: ${depthVal}%;
  --font-stack: ${tokens.fontLabel};
}`;

  const copyCss = () => {
    try {
      navigator.clipboard?.writeText(cssOutput)?.catch(() => {});
    } catch {
      /* ignore clipboard error in restricted contexts */
    }
    setCopiedCss(true);
    setTimeout(() => setCopiedCss(false), 1800);
  };

  const features = [
    {
      id: "surface-physics",
      category: "surface" as const,
      icon: Layers,
      title: `${tokens.styleLabel} Surface Matrix`,
      badge: "Surface",
      desc: `Calibrated elevation and surface polarity anchored on ${tokens.bg} with ${tokens.archetype} edge treatment.`,
      metric: `${radiusVal}px radius`,
    },
    {
      id: "color-polarity",
      category: "surface" as const,
      icon: Palette,
      title: "Verified Palette Contrast",
      badge: "Color",
      desc: `Primary foreground ${tokens.fg} paired with accent ${activeAccent} achieving ${tokens.contrast}:1 contrast.`,
      metric: `WCAG ${tokens.contrastGrade}`,
    },
    {
      id: "type-hierarchy",
      category: "typography" as const,
      icon: Type,
      title: `${tokens.fontLabel} Typographic System`,
      badge: "Typography",
      desc: `Intentional display-to-body hierarchy using ${tokens.fontLabel} scale with consistent optical rhythm.`,
      metric: `${tokens.headings.length} headings`,
    },
    {
      id: "grid-architecture",
      category: "layout" as const,
      icon: Grid,
      title: "Responsive Grid Topology",
      badge: "Layout",
      desc: `Adaptive ${tokens.gridCols.join("-col / ")}-col architecture collapsing cleanly to single-column mobile frames.`,
      metric: `${Math.max(...tokens.gridCols)}-col max`,
    },
    {
      id: "interactive-state",
      category: "interaction" as const,
      icon: Sliders,
      title: "Live Token Manipulation",
      badge: "Interaction",
      desc: "State-driven parameter controls for radius, stroke, and palette accents with zero layout shift.",
      metric: "60 FPS reactive",
    },
    {
      id: "accessibility-guard",
      category: "typography" as const,
      icon: Shield,
      title: "Semantic Structure & Guardrails",
      badge: "Compliance",
      desc: "Keyboard-dismissible dialogs, focus-visible controls, and overflow-safe navigation across viewports.",
      metric: "Zero overflow",
    },
  ];

  const visibleFeatures =
    featureCat === "all" ? features : features.filter((f) => f.category === featureCat);

  const tiers = [
    {
      name: "Core Specification",
      badge: "Open Blueprint",
      price: billingCycle === "annual" ? "$0" : "$0",
      period: "forever",
      desc: `Essential ${tokens.name} design tokens, palette definitions, and canonical component structure.`,
      items: [
        `${tokens.name} AI Design Recipe`,
        "Verbatim React + Tailwind source",
        "Interactive Token Workbench access",
        "MIT open-source blueprint",
      ],
      popular: false,
      cta: "Inspect Blueprint",
    },
    {
      name: "Production Studio",
      badge: "Recommended",
      price: billingCycle === "annual" ? "$24" : "$29",
      period: "per seat / mo",
      desc: `Complete ${tokens.styleLabel.toLowerCase()} kit with multi-viewport primitives and automated token export.`,
      items: [
        "Everything in Core Specification",
        "Responsive desktop/tablet/mobile parity",
        "Live CSS variable synchronization",
        "WCAG contrast telemetry audit",
        "Commercial production license",
      ],
      popular: true,
      cta: "Deploy Studio Kit",
    },
    {
      name: "Enterprise System",
      badge: "Architecture",
      price: billingCycle === "annual" ? "$89" : "$99",
      period: "per seat / mo",
      desc: `Multi-brand governance built around ${tokens.name} principles for distributed engineering teams.`,
      items: [
        "Everything in Production Studio",
        "Custom token pipeline integration",
        "Design system architecture review",
        "Dedicated SLA & regression suite",
      ],
      popular: false,
      cta: "Request Architecture",
    },
  ];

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
  const threeCol = singleCol ? "grid-cols-1" : isTabletView ? "grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div
      className={`w-full max-w-full px-3 sm:px-6 pb-12 pt-8 sm:pt-10 space-y-12 sm:space-y-24 text-left overflow-x-clip ${tokens.fontClass}`}
      style={{ color: tokens.fg }}
    >
      {/* ------------------------------------------------------------------- */}
      {/* STUDIO WORKBENCH (#studio)                                          */}
      {/* ------------------------------------------------------------------- */}
      <section id="studio" className="max-w-7xl mx-auto w-full min-w-0">
        <div style={cardStyle(tokens)} className={`${singleCol ? "p-4" : "p-5 sm:p-8"} space-y-6 w-full min-w-0`}>
          <div
            style={{ borderColor: tokens.border }}
            className={`flex gap-4 pb-5 border-b ${singleCol ? "flex-col items-start" : "flex-col sm:flex-row sm:items-center justify-between"}`}
          >
            <div className="space-y-1 min-w-0 w-full">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: activeAccent }}
                />
                <h2 className={`${singleCol ? "text-base" : "text-base sm:text-xl"} font-bold tracking-tight break-words`}>
                  {tokens.name} Interactive Token Workbench
                </h2>
              </div>
              <p style={{ color: tokens.muted }} className="text-xs sm:text-sm">
                Calibrate surface geometry, border weight, and palette accents in real time.
              </p>
            </div>

            <div
              style={{
                backgroundColor: tokens.surfaceAlt,
                borderColor: tokens.border,
                borderWidth: "1px",
                borderStyle: "solid",
                borderRadius: `${Math.min(tokens.radiusPx, 12)}px`,
              }}
              className="inline-flex flex-wrap max-w-full p-1 gap-1 self-start sm:self-auto"
            >
              {(
                [
                  { id: "specimen", label: "Live Specimen", icon: Eye },
                  { id: "telemetry", label: "Telemetry", icon: Cpu },
                  { id: "tokens", label: "CSS Tokens", icon: Layers },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = studioTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStudioTab(tab.id)}
                    style={{
                      backgroundColor: active ? activeAccent : "transparent",
                      color: active ? tokens.accentFg : tokens.muted,
                      borderRadius: `${Math.min(tokens.radiusPx, 8)}px`,
                    }}
                    className="px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 transition-all"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`grid gap-6 items-start ${singleCol ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            {/* Controls Column */}
            <div
              style={{
                backgroundColor: tokens.surfaceAlt,
                borderColor: tokens.border,
                borderWidth: "1px",
                borderStyle: "solid",
                borderRadius: `${Math.min(tokens.radiusPx, 14)}px`,
              }}
              className={`${singleCol ? "w-full min-w-0" : "lg:col-span-4 min-w-0"} p-4 sm:p-5 space-y-5`}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ color: activeAccent }}
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Design Controls</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setRadiusVal(tokens.radiusPx);
                    setBorderVal(tokens.archetype === "brutalist" ? 2 : 1);
                    setDepthVal(tokens.archetype === "editorial" || tokens.archetype === "swiss" ? 15 : 65);
                    setActiveAccent(tokens.accent);
                  }}
                  style={{ color: tokens.muted }}
                  className="text-[11px] flex items-center gap-1 hover:opacity-100 opacity-80"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span>Corner Radius</span>
                  <span className="font-mono font-semibold" style={{ color: activeAccent }}>
                    {radiusVal}px
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={28}
                  value={radiusVal}
                  onChange={(e) => setRadiusVal(Number(e.target.value))}
                  style={{ accentColor: activeAccent }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span>Border Weight</span>
                  <span className="font-mono font-semibold" style={{ color: activeAccent }}>
                    {borderVal}px
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={4}
                  value={borderVal}
                  onChange={(e) => setBorderVal(Number(e.target.value))}
                  style={{ accentColor: activeAccent }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span>Elevation Depth</span>
                  <span className="font-mono font-semibold" style={{ color: activeAccent }}>
                    {depthVal}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={depthVal}
                  onChange={(e) => setDepthVal(Number(e.target.value))}
                  style={{ accentColor: activeAccent }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="text-xs mb-2">Theme Palette Swatches</div>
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
                        borderRadius: `${Math.min(radiusVal, 8)}px`,
                      }}
                      className="w-7 h-7 transition-transform hover:scale-110"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Live Viewport Column */}
            <div className={singleCol ? "w-full min-w-0" : "lg:col-span-8 min-w-0"}>
              {studioTab === "specimen" && (
                <div
                  style={{
                    backgroundColor: tokens.bg,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: `${radiusVal}px`,
                  }}
                  className={`${singleCol ? "p-4 min-h-[240px]" : "p-6 sm:p-10 min-h-[290px]"} flex items-center justify-center relative overflow-hidden`}
                >
                  <div
                    style={{
                      backgroundColor: tokens.surface,
                      color: tokens.fg,
                      borderColor: activeAccent,
                      borderWidth: `${borderVal}px`,
                      borderStyle: "solid",
                      borderRadius: `${radiusVal}px`,
                      boxShadow:
                        tokens.archetype === "brutalist"
                          ? `${Math.round(depthVal / 12)}px ${Math.round(depthVal / 12)}px 0px ${tokens.fg}`
                          : `0 ${Math.round(depthVal / 3)}px ${Math.round(depthVal * 0.7)}px rgba(0,0,0,${(depthVal / 220).toFixed(2)})`,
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
                            borderRadius: `${Math.min(radiusVal, 10)}px`,
                          }}
                          className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                        >
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">{tokens.name} Surface Unit</div>
                          <div style={{ color: tokens.muted }} className="text-[11px] font-mono truncate">
                            radius({radiusVal}px) · border({borderVal}px) · depth({depthVal}%)
                          </div>
                        </div>
                      </div>
                      <span
                        style={{
                          borderColor: activeAccent,
                          color: activeAccent,
                          borderWidth: "1px",
                          borderStyle: "solid",
                          borderRadius: `${Math.min(radiusVal, 999)}px`,
                        }}
                        className="px-2 py-0.5 text-[10px] font-mono uppercase flex-shrink-0"
                      >
                        Live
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
                        Contrast {tokens.contrast}:1 ({tokens.contrastGrade})
                      </span>
                      <button
                        type="button"
                        onClick={copyCss}
                        style={{
                          backgroundColor: activeAccent,
                          color: tokens.accentFg,
                          borderRadius: `${Math.min(radiusVal, 8)}px`,
                        }}
                        className="px-3 py-1 text-xs font-semibold flex items-center gap-1.5"
                      >
                        {copiedCss ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedCss ? "Copied" : "Copy CSS"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {studioTab === "telemetry" && (
                <div
                  style={{
                    backgroundColor: tokens.surfaceAlt,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: `${radiusVal}px`,
                  }}
                  className="p-5 sm:p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">Measured Theme Telemetry</span>
                    <span className="text-xs font-mono" style={{ color: activeAccent }}>
                      {tokens.styleLabel}
                    </span>
                  </div>
                  <div className={`grid gap-3 ${singleCol ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
                    {[
                      { label: "Contrast Ratio", val: `${tokens.contrast}:1`, sub: `Grade ${tokens.contrastGrade}` },
                      { label: "Typography Stack", val: tokens.fontLabel, sub: `${tokens.headings.length} tracked headings` },
                      { label: "Color Polarity", val: tokens.isDark ? "Dark Ground" : "Light Ground", sub: `${tokens.palette.length} palette tokens` },
                    ].map((m) => (
                      <div
                        key={m.label}
                        style={cardStyle(tokens, { borderRadius: `${Math.min(radiusVal, 12)}px` })}
                        className="p-3.5"
                      >
                        <div style={{ color: tokens.muted }} className="text-[11px]">{m.label}</div>
                        <div className="text-base font-bold font-mono mt-1">{m.val}</div>
                        <div className="text-[10px] font-mono mt-0.5" style={{ color: activeAccent }}>{m.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {studioTab === "tokens" && (
                <div
                  style={{
                    backgroundColor: tokens.surfaceAlt,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: `${radiusVal}px`,
                  }}
                  className="p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider" style={{ color: activeAccent }}>
                      Computed CSS Custom Properties
                    </span>
                    <button
                      type="button"
                      onClick={copyCss}
                      style={{
                        borderColor: tokens.border,
                        borderWidth: "1px",
                        borderStyle: "solid",
                        borderRadius: `${Math.min(radiusVal, 8)}px`,
                      }}
                      className="px-3 py-1 text-xs font-medium flex items-center gap-1.5 flex-shrink-0 whitespace-nowrap"
                    >
                      {copiedCss ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCss ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <pre
                    style={{
                      backgroundColor: tokens.bg,
                      color: tokens.fg,
                      borderColor: tokens.border,
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderRadius: `${Math.min(radiusVal, 10)}px`,
                    }}
                    className="p-4 font-mono text-xs overflow-x-auto leading-relaxed"
                  >
                    {cssOutput}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* ARCHITECTURAL PRIMITIVES (#features)                                */}
      {/* ------------------------------------------------------------------- */}
      <section id="features" className="max-w-7xl mx-auto w-full space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span
            className="text-xs font-mono uppercase tracking-widest block"
            style={{ color: activeAccent }}
          >
            Core System Primitives
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Engineered for {tokens.name} fidelity
          </h2>
          <p style={{ color: tokens.muted }} className="text-xs sm:text-base leading-relaxed">
            {tokens.summary}
          </p>

          <div
            style={{
              backgroundColor: tokens.surfaceAlt,
              borderColor: tokens.border,
              borderWidth: "1px",
              borderStyle: "solid",
              borderRadius: `${Math.min(tokens.radiusPx, 14)}px`,
            }}
            className="mt-4 inline-flex flex-wrap justify-center max-w-full p-1 gap-1"
          >
            {(
              [
                { id: "all", label: "All Primitives" },
                { id: "surface", label: "Surface" },
                { id: "typography", label: "Typography" },
                { id: "layout", label: "Layout" },
                { id: "interaction", label: "Interaction" },
              ] as const
            ).map((cat) => {
              const active = featureCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFeatureCat(cat.id)}
                  style={{
                    backgroundColor: active ? activeAccent : "transparent",
                    color: active ? tokens.accentFg : tokens.muted,
                    borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
                  }}
                  className="px-3.5 py-1.5 text-xs font-medium transition-all"
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={`grid gap-5 ${threeCol}`}>
          {visibleFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                style={cardStyle(tokens)}
                className="p-6 flex flex-col justify-between transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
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
                    <span
                      style={{
                        borderColor: tokens.border,
                        borderWidth: "1px",
                        borderStyle: "solid",
                        color: tokens.muted,
                        borderRadius: `${Math.min(tokens.radiusPx, 999)}px`,
                      }}
                      className="text-[10px] font-mono uppercase px-2.5 py-0.5"
                    >
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold tracking-tight">{feat.title}</h3>
                  <p style={{ color: tokens.muted }} className="mt-2 text-xs sm:text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div
                  style={{ borderColor: tokens.border }}
                  className="mt-5 pt-3 border-t flex items-center justify-between text-[11px] font-mono"
                >
                  <span style={{ color: tokens.muted }}>Specification</span>
                  <span className="font-semibold" style={{ color: activeAccent }}>
                    {feat.metric}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* SYSTEM METRICS (#metrics)                                           */}
      {/* ------------------------------------------------------------------- */}
      <section id="metrics" className="max-w-7xl mx-auto w-full min-w-0">
        <div style={cardStyle(tokens)} className={`${singleCol ? "p-4" : "p-6 sm:p-10"} w-full min-w-0`}>
          <div className={`grid gap-8 items-center ${singleCol ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
            <div className={`${singleCol ? "w-full min-w-0" : "lg:col-span-5 min-w-0"} space-y-4`}>
              <span
                className="text-xs font-mono uppercase tracking-widest block"
                style={{ color: activeAccent }}
              >
                Architecture Telemetry
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                Calibrated for {tokens.category.toLowerCase()}
              </h2>
              <p style={{ color: tokens.muted }} className="text-xs sm:text-sm leading-relaxed">
                Every token in {tokens.name} is verified for legibility, polarity discipline, and responsive grid stability across desktop, tablet, and mobile viewports.
              </p>

              <div className="pt-2 space-y-2 text-xs">
                {[
                  `Verified ${tokens.contrast}:1 foreground-to-ground contrast (${tokens.contrastGrade})`,
                  `Responsive ${tokens.gridCols.join("-col / ")}-col adaptive container layout`,
                  `Strict adherence to ${tokens.palette.slice(0, 3).join(" · ")} palette`,
                ].map((line) => (
                  <div key={line} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: activeAccent }} />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${singleCol ? "w-full min-w-0" : "lg:col-span-7 min-w-0"} grid ${twoCol} gap-4`}>
              {[
                { label: "Contrast Ratio", value: `${tokens.contrast}:1`, sub: `WCAG ${tokens.contrastGrade} verified` },
                { label: "Palette Tokens", value: `${tokens.palette.length}`, sub: "Extracted hex values" },
                { label: "Grid Density", value: `${Math.max(...tokens.gridCols)}-Col`, sub: "Responsive breakpoint scale" },
                { label: "Style Engine", value: tokens.archetype.toUpperCase(), sub: tokens.styleLabel },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    backgroundColor: tokens.surfaceAlt,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: `${Math.min(tokens.radiusPx, 14)}px`,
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
      {/* EDITIONS & PRICING TIERS (#tiers)                                   */}
      {/* ------------------------------------------------------------------- */}
      <section id="tiers" className="max-w-7xl mx-auto w-full space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest block" style={{ color: activeAccent }}>
            System Editions
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Deploy {tokens.name} at scale
          </h2>
          <p style={{ color: tokens.muted }} className="text-xs sm:text-sm">
            Structured licensing and blueprint access for solo builders and product teams.
          </p>

          <div
            style={{
              backgroundColor: tokens.surfaceAlt,
              borderColor: tokens.border,
              borderWidth: "1px",
              borderStyle: "solid",
              borderRadius: `${Math.min(tokens.radiusPx, 14)}px`,
            }}
            className="mt-4 inline-flex flex-wrap justify-center max-w-full items-center gap-1 p-1"
          >
            {(["monthly", "annual"] as const).map((cycle) => {
              const active = billingCycle === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => setBillingCycle(cycle)}
                  style={{
                    backgroundColor: active ? activeAccent : "transparent",
                    color: active ? tokens.accentFg : tokens.muted,
                    borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
                  }}
                  className="px-3.5 py-1.5 text-xs font-medium flex items-center gap-1.5 transition-all"
                >
                  <span>{cycle === "monthly" ? "Monthly" : "Annual (Save 20%)"}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`grid gap-6 items-stretch ${threeCol}`}>
          {tiers.map((tier) => (
            <div
              key={tier.name}
              style={cardStyle(tokens, {
                borderColor: tier.popular ? activeAccent : tokens.border,
                borderWidth: tier.popular ? "2px" : tokens.borderWidth,
              })}
              className="p-6 sm:p-7 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold tracking-tight">{tier.name}</h3>
                  <span
                    style={{
                      backgroundColor: tier.popular ? activeAccent : tokens.surfaceAlt,
                      color: tier.popular ? tokens.accentFg : tokens.muted,
                      borderRadius: `${Math.min(tokens.radiusPx, 6)}px`,
                    }}
                    className="text-[10px] font-mono uppercase px-2 py-0.5 flex-shrink-0"
                  >
                    {tier.badge}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-black font-mono">{tier.price}</span>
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
                  borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
                }}
                className="w-full py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* CLOSING CTA (#cta)                                                  */}
      {/* ------------------------------------------------------------------- */}
      <section id="cta" className="max-w-7xl mx-auto w-full min-w-0">
        <div style={cardStyle(tokens)} className={`${singleCol ? "p-5" : "p-6 sm:p-12"} text-center space-y-5 w-full min-w-0`}>
          <div className="max-w-2xl mx-auto space-y-4">
            <span
              style={{
                borderColor: tokens.border,
                borderWidth: "1px",
                borderStyle: "solid",
                color: activeAccent,
                borderRadius: `${Math.min(tokens.radiusPx, 999)}px`,
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono uppercase"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Ready for Deployment</span>
            </span>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Ship interfaces in {tokens.name}
            </h2>
            <p style={{ color: tokens.muted }} className="text-xs sm:text-sm leading-relaxed">
              Copy the AI design recipe, inspect the verbatim React implementation, or initialize a token workspace below.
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
                placeholder="architect@appository.dev"
                style={{
                  backgroundColor: tokens.bg,
                  color: tokens.fg,
                  borderColor: tokens.border,
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
                }}
                className="flex-1 min-w-0 px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none placeholder:opacity-60"
              />
              <button
                type="submit"
                style={{
                  backgroundColor: activeAccent,
                  color: tokens.accentFg,
                  borderRadius: `${Math.min(tokens.radiusPx, 10)}px`,
                }}
                className="px-5 py-2.5 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 flex-shrink-0 hover:opacity-90 transition-opacity"
              >
                <span>{ctaSubmitted ? "Initialized" : "Get Blueprint"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* STRUCTURED MULTI-COLUMN FOOTER                                      */}
      {/* ------------------------------------------------------------------- */}
      <footer className="max-w-7xl mx-auto w-full pt-2 min-w-0">
        <div style={cardStyle(tokens)} className={`${singleCol ? "p-5" : "p-6 sm:p-10"} space-y-8 w-full min-w-0`}>
          <div className={`grid gap-8 pb-6 border-b ${singleCol ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"}`} style={{ borderColor: tokens.border }}>
            <div className={singleCol ? "" : "md:col-span-5 space-y-3"}>
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: activeAccent,
                    color: tokens.accentFg,
                    borderRadius: `${Math.min(tokens.radiusPx, 8)}px`,
                  }}
                  className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span className="font-bold text-sm sm:text-base">{tokens.name}</span>
              </div>
              <p style={{ color: tokens.muted }} className="text-xs leading-relaxed max-w-sm mt-2">
                Canonical {tokens.styleLabel.toLowerCase()} reference implementation inside the Appository theme warehouse.
              </p>
            </div>

            <div className={singleCol ? "space-y-2" : "md:col-span-2 space-y-2"}>
              <div className="text-xs font-bold uppercase tracking-wider">Sections</div>
              <ul style={{ color: tokens.muted }} className="space-y-1.5 text-xs">
                <li><a href="#hero" className="hover:underline">Overview</a></li>
                <li><a href="#studio" className="hover:underline">Token Workbench</a></li>
                <li><a href="#features" className="hover:underline">Primitives</a></li>
                <li><a href="#metrics" className="hover:underline">Telemetry</a></li>
              </ul>
            </div>

            <div className={singleCol ? "space-y-2" : "md:col-span-2 space-y-2"}>
              <div className="text-xs font-bold uppercase tracking-wider">System</div>
              <ul style={{ color: tokens.muted }} className="space-y-1.5 text-xs">
                <li><a href="#tiers" className="hover:underline">Editions</a></li>
                <li><span>{tokens.fontLabel}</span></li>
                <li><span>{tokens.contrast}:1 ({tokens.contrastGrade})</span></li>
              </ul>
            </div>

            <div className={singleCol ? "space-y-2" : "md:col-span-3 space-y-2"}>
              <div className="text-xs font-bold uppercase tracking-wider">Appository</div>
              <p style={{ color: tokens.muted }} className="text-xs leading-relaxed">
                Open-source visual architecture catalogue for AI coding agents.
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
            <span>{footerNote || `© ${new Date().getFullYear()} Appository · ${tokens.name}`}</span>
            <span>{tokens.category} · MIT Blueprint</span>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------------- */}
      {/* INTERACTIVE ACTION MODAL                                            */}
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
                  {activeModal === "tier" ? `Deploy ${tokens.name} Edition` : `Connect ${tokens.name} Workspace`}
                </h3>
                <p style={{ color: tokens.muted }} className="text-[11px] font-mono truncate">
                  {tokens.styleLabel} · {tokens.slug}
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
                <label className="block text-xs font-medium mb-1">Workspace Session Key</label>
                <input
                  type="text"
                  value={sessionId}
                  onChange={(e) => setSessionId(e.target.value)}
                  placeholder={`appository_${tokens.slug}_live`}
                  style={{
                    backgroundColor: tokens.bg,
                    color: tokens.fg,
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: `${Math.min(tokens.radiusPx, 8)}px`,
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
                  borderRadius: `${Math.min(tokens.radiusPx, 8)}px`,
                  color: activeAccent,
                }}
                className="p-3 text-[11px] font-mono flex items-center gap-2"
              >
                <Terminal className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Tokens calibrated: {tokens.palette.slice(0, 3).join(", ")}</span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  style={{
                    borderColor: tokens.border,
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: `${Math.min(tokens.radiusPx, 8)}px`,
                  }}
                  className="px-3.5 py-1.5 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    backgroundColor: activeAccent,
                    color: tokens.accentFg,
                    borderRadius: `${Math.min(tokens.radiusPx, 8)}px`,
                  }}
                  className="px-4 py-1.5 text-xs font-semibold flex items-center gap-1.5"
                >
                  {modalStatus === "syncing"
                    ? "Syncing..."
                    : modalStatus === "ready"
                    ? "Connected"
                    : "Initialize"}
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
