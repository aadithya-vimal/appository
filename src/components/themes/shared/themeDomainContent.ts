import type { ThemeDesignTokens } from "./themeTokensCore";
// @ts-ignore — pure ESM single source of truth shared with Node build scripts
import { resolveDomainProfile as resolveCore } from "./themeDomainCore.mjs";

export type LayoutVariant =
  | "editorial-print"
  | "command-telemetry"
  | "brutalist-poster"
  | "atelier-showcase"
  | "tactile-studio"
  | "spatial-product";

export interface DomainControlSpec {
  label: string;
  unit: string;
  min: number;
  max: number;
  defaultVal: number;
}

export interface DomainCardItem {
  id: string;
  category: string;
  title: string;
  badge: string;
  desc: string;
  metric: string;
}

export interface DomainTierItem {
  name: string;
  badge: string;
  priceMonthly: string;
  priceAnnual: string;
  period: string;
  desc: string;
  items: string[];
  popular?: boolean;
  cta: string;
}

export interface DomainProfile {
  layoutVariant: LayoutVariant;
  navLinks: { label: string; href: string }[];
  navCta: string;
  studioEyebrow: string;
  studioTitle: string;
  studioSubtitle: string;
  studioTabs: [string, string, string];
  controls: [DomainControlSpec, DomainControlSpec, DomainControlSpec];
  specimenStatus: string;
  specimenFooterLabel: string;
  exportHeader: string;
  featuresEyebrow: string;
  featuresTitle: string;
  featuresSubtitle: string;
  featureCategories: { id: string; label: string }[];
  cards: DomainCardItem[];
  metricsEyebrow: string;
  metricsTitle: string;
  metricsSummary: string;
  checklist: string[];
  statTiles: { label: string; value: string; sub: string }[];
  tiersEyebrow: string;
  tiersTitle: string;
  tiersSubtitle: string;
  cadenceLabels: [string, string];
  tiers: DomainTierItem[];
  ctaBadge: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPlaceholder: string;
  ctaButton: string;
  modalTitle: string;
  modalInputLabel: string;
  modalPlaceholder: string;
  footerSummary: string;
  footerCol1Title: string;
  footerCol2Title: string;
}

export function resolveDomainProfile(t: ThemeDesignTokens): DomainProfile {
  return resolveCore(t) as DomainProfile;
}
