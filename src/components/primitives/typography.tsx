"use client";

import React from "react";

// 1. Editorial Newspaper Masthead
export const MastheadHeader: React.FC<{
  title: string;
  issueNo?: string;
  dateStr?: string;
  tagline?: string;
  className?: string;
}> = ({
  title,
  issueNo = "VOL. LXXIV · NO. 28,410",
  dateStr = "AUTUMN / EQUINOX EDITION",
  tagline = "The Daily Chronicle of Contemporary Typography & Material Thought",
  className = "",
}) => (
  <header className={`text-center space-y-2 select-none ${className}`}>
    <div className="flex items-center justify-between border-t border-b-2 border-black dark:border-white py-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-gray-700 dark:text-gray-300">
      <span>{issueNo}</span>
      <span className="hidden sm:inline font-bold">{tagline}</span>
      <span>{dateStr}</span>
    </div>
    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-black tracking-tight uppercase py-2 leading-none">
      {title}
    </h1>
    <div className="border-b border-black dark:border-white py-0.5" />
  </header>
);

// 2. Editorial Drop-Cap Paragraph
export const DropCapParagraph: React.FC<{
  letter: string;
  children: React.ReactNode;
  fontFamily?: string;
  className?: string;
}> = ({
  letter,
  children,
  fontFamily = "font-serif",
  className = "",
}) => (
  <p className={`text-sm sm:text-base leading-relaxed text-justify ${className}`}>
    <span
      className={`float-left text-5xl sm:text-6xl font-black leading-none mr-3 pt-1 ${fontFamily}`}
    >
      {letter}
    </span>
    {children}
  </p>
);

// 3. Cyber HUD Telemetry Coordinate Stamp
export const HUDTelemetryBadge: React.FC<{
  sector?: string;
  status?: string;
  coords?: string;
  color?: "cyan" | "magenta" | "emerald" | "amber";
}> = ({
  sector = "SEC-09A",
  status = "ONLINE",
  coords = "47.284° N / 12.842° E",
  color = "cyan",
}) => {
  const colorMap = {
    cyan: "text-[#00F0FF] border-[#00F0FF]/40 bg-[#00F0FF]/10",
    magenta: "text-[#FF0055] border-[#FF0055]/40 bg-[#FF0055]/10",
    emerald: "text-[#10B981] border-[#10B981]/40 bg-[#10B981]/10",
    amber: "text-[#F59E0B] border-[#F59E0B]/40 bg-[#F59E0B]/10",
  };

  return (
    <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded border font-mono text-[11px] uppercase tracking-wider ${colorMap[color]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
      <span>{sector} // {status}</span>
      <span className="opacity-60 hidden sm:inline">[{coords}]</span>
    </div>
  );
};

// 4. Asymmetric Diagonal Typography Banner
export const DiagonalBanner: React.FC<{
  text: string;
  bg?: string;
  textColor?: string;
  angle?: number;
  className?: string;
}> = ({
  text,
  bg = "bg-[#D02020]",
  textColor = "text-white",
  angle = -3,
  className = "",
}) => (
  <div
    style={{ transform: `rotate(${angle}deg)` }}
    className={`inline-block py-2 px-6 ${bg} ${textColor} font-sans font-black uppercase tracking-wider text-sm sm:text-base shadow-lg ${className}`}
  >
    {text}
  </div>
);

// 5. Archival Rubber Stamp Badge
export const RubberStampBadge: React.FC<{
  text: string;
  subtext?: string;
  color?: string;
  rotate?: number;
}> = ({
  text,
  subtext = "CERTIFIED",
  color = "text-[#B91C1C] border-[#B91C1C]",
  rotate = -4,
}) => (
  <div
    style={{ transform: `rotate(${rotate}deg)` }}
    className={`inline-flex flex-col items-center justify-center p-2.5 rounded-lg border-2 border-dashed ${color} font-mono text-center uppercase pointer-events-none select-none`}
  >
    <span className="text-xs font-black tracking-widest">{text}</span>
    {subtext && <span className="text-[9px] font-bold opacity-80">{subtext}</span>}
  </div>
);
