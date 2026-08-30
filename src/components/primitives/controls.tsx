"use client";

import React, { useState } from "react";

// 1. Translucent Aqua Gel Button (Frutiger Aero style)
export const GelAquaButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  color?: "blue" | "green" | "pink";
  className?: string;
}> = ({
  children,
  onClick,
  color = "blue",
  className = "",
}) => {
  const gradientMap = {
    blue: "from-[#38BDF8] via-[#0284C7] to-[#0369A1] shadow-[0_4px_12px_rgba(2,132,199,0.5)]",
    green: "from-[#4ADE80] via-[#16A34A] to-[#15803D] shadow-[0_4px_12px_rgba(22,163,74,0.5)]",
    pink: "from-[#F472B6] via-[#DB2777] to-[#BE185D] shadow-[0_4px_12px_rgba(219,39,119,0.5)]",
  };

  return (
    <button
      onClick={onClick}
      className={`relative px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-b ${gradientMap[color]} border-t border-white/60 active:scale-95 transition-all overflow-hidden ${className}`}
    >
      {/* Top Gloss Curve Simulation */}
      <div className="absolute inset-x-2 top-0.5 h-1/2 bg-gradient-to-b from-white/60 to-transparent rounded-t-full pointer-events-none" />
      <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">{children}</span>
    </button>
  );
};

// 2. Analog Rotatable Hardware Volume Dial
export const AnalogVolumeDial: React.FC<{
  value?: number;
  min?: number;
  max?: number;
  onChange?: (val: number) => void;
  size?: number;
}> = ({
  value = 65,
  min = 0,
  max = 100,
  onChange,
  size = 72,
}) => {
  const angle = ((value - min) / (max - min)) * 270 - 135;

  return (
    <div
      style={{ width: size, height: size }}
      className="relative rounded-full bg-[#E0E5EC] shadow-[-4px_-4px_10px_rgba(255,255,255,0.9),4px_4px_10px_rgba(163,177,198,0.7)] flex items-center justify-center cursor-pointer select-none"
      onClick={() => onChange && onChange(Math.min(max, value + 10 > max ? min : value + 15))}
    >
      {/* Inner Indented Rim */}
      <div className="w-3/4 h-3/4 rounded-full bg-[#E0E5EC] shadow-[inset_-2px_-2px_5px_rgba(255,255,255,0.8),inset_2px_2px_5px_rgba(163,177,198,0.5)] flex items-center justify-center">
        {/* Indicator Notch */}
        <div
          style={{ transform: `rotate(${angle}deg)` }}
          className="w-full h-full relative flex items-start justify-center transition-transform duration-200"
        >
          <div className="w-1 h-3 bg-blue-500 rounded-full mt-1" />
        </div>
      </div>
    </div>
  );
};

// 3. Chamfered Polygon Esports Health / Shield Gauge
export const EsportsHealthGauge: React.FC<{
  label: string;
  current: number;
  max?: number;
  color?: "red" | "cyan" | "gold";
}> = ({
  label,
  current,
  max = 100,
  color = "red",
}) => {
  const percent = Math.min(100, Math.max(0, (current / max) * 100));

  const barColor = {
    red: "from-rose-600 to-rose-400 border-rose-500/40 text-rose-400",
    cyan: "from-cyan-600 to-cyan-400 border-cyan-500/40 text-cyan-400",
    gold: "from-amber-600 to-amber-400 border-amber-500/40 text-amber-400",
  }[color];

  return (
    <div className="space-y-1 font-mono text-xs">
      <div className={`flex justify-between font-bold text-[11px] ${barColor.split(" ")[2]}`}>
        <span>{label}</span>
        <span>{current} / {max}</span>
      </div>
      <div className="w-full h-2.5 bg-[#120B24] rounded-sm overflow-hidden border border-white/20">
        <div
          style={{ width: `${percent}%` }}
          className={`h-full bg-gradient-to-r ${barColor.split(" ")[0]} ${barColor.split(" ")[1]} transition-all duration-300`}
        />
      </div>
    </div>
  );
};

// 4. Financial Candlestick Bar
export const CandlestickBar: React.FC<{
  heightPercent: number;
  isGreen: boolean;
}> = ({ heightPercent, isGreen }) => (
  <div className="flex-1 flex flex-col items-center justify-end h-full">
    <div className={`w-[1px] ${isGreen ? "bg-emerald-400" : "bg-rose-400"} h-1.5`} />
    <div
      style={{ height: `${heightPercent}%` }}
      className={`w-full rounded-xs ${isGreen ? "bg-emerald-500" : "bg-rose-500"}`}
    />
    <div className={`w-[1px] ${isGreen ? "bg-emerald-400" : "bg-rose-400"} h-1.5`} />
  </div>
);
