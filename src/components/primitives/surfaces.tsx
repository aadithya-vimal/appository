"use client";

import React from "react";

// 1. Washi Tape Strip
export const WashiTape: React.FC<{
  className?: string;
  color?: string;
  rotate?: number;
  width?: string;
}> = ({
  className = "",
  color = "bg-[#E6D7B9]/80",
  rotate = -2,
  width = "w-28",
}) => (
  <div
    style={{ transform: `rotate(${rotate}deg)` }}
    className={`h-6 ${width} ${color} backdrop-blur-sm border-t border-b border-white/50 shadow-sm pointer-events-none ${className}`}
  />
);

// 2. Blueprint Millimeter Coordinate Grid Overlay
export const BlueprintGridOverlay: React.FC<{
  majorColor?: string;
  minorColor?: string;
  opacity?: number;
}> = ({
  majorColor = "#005086",
  minorColor = "#003559",
  opacity = 0.75,
}) => (
  <div
    style={{ opacity }}
    className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,var(--minor)_1px,transparent_1px),linear-gradient(to_bottom,var(--minor)_1px,transparent_1px)] bg-[size:24px_24px]"
  >
    <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--major)_1px,transparent_1px),linear-gradient(to_bottom,var(--major)_1px,transparent_1px)] bg-[size:120px_120px]" />
  </div>
);

// 3. CRT Phosphor Scanline Overlay
export const CRTScanlineOverlay: React.FC<{
  tint?: "green" | "amber" | "cyan";
  opacity?: number;
}> = ({
  tint = "green",
  opacity = 0.6,
}) => {
  const scanColor =
    tint === "green"
      ? "rgba(57, 255, 20, 0.04)"
      : tint === "amber"
      ? "rgba(245, 158, 11, 0.04)"
      : "rgba(0, 240, 255, 0.04)";

  return (
    <div
      style={{
        opacity,
        backgroundImage: `linear-gradient(${scanColor} 50%, transparent 50%)`,
        backgroundSize: "100% 4px",
      }}
      className="absolute inset-0 pointer-events-none z-10 animate-pulse"
    />
  );
};

// 4. Neo-Brutalist Solid Card
export const BrutalistCard: React.FC<{
  children: React.ReactNode;
  bg?: string;
  borderWidth?: string;
  shadowOffset?: string;
  className?: string;
  onClick?: () => void;
}> = ({
  children,
  bg = "bg-white",
  borderWidth = "border-3 sm:border-4",
  shadowOffset = "shadow-[5px_5px_0px_#000]",
  className = "",
  onClick,
}) => (
  <div
    onClick={onClick}
    className={`${bg} ${borderWidth} border-black ${shadowOffset} rounded-none transition-all ${
      onClick ? "cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none" : ""
    } ${className}`}
  >
    {children}
  </div>
);

// 5. Liquid Metallic Chrome Bevel Frame
export const ChromeBevelCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => (
  <div
    className={`p-0.5 rounded-2xl bg-gradient-to-b from-white via-[#94A3B8] to-[#334155] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_10px_25px_rgba(0,0,0,0.3)] ${className}`}
  >
    <div className="rounded-[14px] bg-gradient-to-b from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8] p-5 text-slate-900">
      {children}
    </div>
  </div>
);

// 6. Frosted Glass Optical Refraction Card
export const FrostedGlassCard: React.FC<{
  children: React.ReactNode;
  blur?: string;
  translucency?: string;
  borderColor?: string;
  className?: string;
}> = ({
  children,
  blur = "backdrop-blur-xl",
  translucency = "bg-white/10 dark:bg-black/30",
  borderColor = "border-white/20 dark:border-white/10",
  className = "",
}) => (
  <div
    className={`relative rounded-2xl border ${borderColor} ${translucency} ${blur} shadow-[0_8px_32px_rgba(0,0,0,0.25)] ${className}`}
  >
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
    {children}
  </div>
);

// 7. Dual-Shadow Soft UI Extrusion
export const DualShadowCard: React.FC<{
  children: React.ReactNode;
  isInset?: boolean;
  className?: string;
}> = ({ children, isInset = false, className = "" }) => (
  <div
    className={`bg-[#E0E5EC] rounded-2xl p-6 transition-all ${
      isInset
        ? "shadow-[inset_-5px_-5px_10px_rgba(255,255,255,0.9),inset_5px_5px_10px_rgba(163,177,198,0.6)]"
        : "shadow-[-6px_-6px_14px_rgba(255,255,255,0.9),6px_6px_14px_rgba(163,177,198,0.6)]"
    } ${className}`}
  >
    {children}
  </div>
);
