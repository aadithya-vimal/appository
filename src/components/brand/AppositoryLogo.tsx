import React from "react";

type Variant = "icon" | "full" | "wordmark";
type Size = "sm" | "md" | "lg" | number;

interface Props {
  variant?: Variant;
  size?: Size;
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  showWordmark?: boolean;
}

/**
 * Appository — Visual Repository for AI Coding Agents
 *
 * Mark concept:
 * - Rounded square (warehouse container) in primary blue
 * - Letter "A" formed by two diagonal strokes → appository initial
 * - Three horizontal shelves inside the A → warehouse/repository layers
 * - Bottom two shelves are slightly shorter & muted → depth/stacking
 * - Works at 16px (favicon) through 512px (OG)
 */
export const AppositoryMark: React.FC<{
  size?: number;
  className?: string;
  idSuffix?: string;
}> = ({ size = 32, className, idSuffix = "" }) => {
  const s = typeof size === "number" ? size : 32;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Appository mark"
      className={className}
    >
      {/* Container */}
      <rect width={32} height={32} rx={7} fill="#3B82F6" />
      {/* Subtle inner highlight for glass depth */}
      <rect
        x={1}
        y={1}
        width={30}
        height={30}
        rx={6}
        stroke="white"
        strokeOpacity={0.14}
      />
      {/* A — left diagonal */}
      <path
        d="M9.2 23.5L16 8.2L22.8 23.5"
        stroke="white"
        strokeWidth={2.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crossbar — main shelf */}
      <rect x={12} y={14.9} width={8} height={2.2} rx={1.1} fill="white" />
      {/* Secondary shelves — warehouse levels */}
      <rect
        x={11.2}
        y={18.6}
        width={9.6}
        height={1.7}
        rx={0.85}
        fill="white"
        opacity={0.88}
      />
      <rect
        x={11.8}
        y={21.25}
        width={8.4}
        height={1.3}
        rx={0.65}
        fill="white"
        opacity={0.72}
      />
      {/* Top aperture dot — AI agent hint (subtle) */}
      <circle cx={16} cy={11.2} r={1.15} fill="white" opacity={0.95} />
    </svg>
  );
};

export const AppositoryLogo: React.FC<Props> = ({
  variant = "full",
  size = "md",
  className = "",
  iconClassName = "",
  textClassName = "",
}) => {
  const iconSize =
    typeof size === "number"
      ? size
      : size === "sm"
        ? 28
        : size === "lg"
          ? 36
          : 32;

  if (variant === "icon") {
    return <AppositoryMark size={iconSize} className={iconClassName} />;
  }

  if (variant === "wordmark") {
    return (
      <span
        className={`font-bold tracking-tight leading-none select-none ${textClassName} ${className}`}
        style={{ fontFeatureSettings: '"ss01" 1' }}
      >
        Appository
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label="Appository"
    >
      <AppositoryMark size={iconSize} className={iconClassName} />
      <span
        className={`font-bold tracking-tight leading-none text-xl ${textClassName}`}
      >
        Appository
      </span>
    </span>
  );
};

export default AppositoryLogo;
