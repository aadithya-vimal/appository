"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Type, Sliders, AlignLeft, RefreshCw } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TypeSpecimenWebsiteProps {
  isStandalone?: boolean;
}

export const TypeSpecimenWebsite: React.FC<TypeSpecimenWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [weight, setWeight] = useState(600);
  const [fontSize, setFontSize] = useState(48);

  return (
    <div className="relative min-h-screen w-full bg-[#FAFAF8] text-[#1A1A1A] font-sans selection:bg-[#FF4500] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="type-specimen" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-5xl mx-auto space-y-8">
        <header className="border-b-2 border-black pb-6 space-y-3">
          <div className="flex justify-between items-center text-xs font-mono font-bold uppercase tracking-widest text-[#666]">
            <span>FOUNDRY TYPE SPECIMEN SHEET</span>
            <span>VARIABLE AXIS: WGHT (100–900)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-black">
            Neue Haas Grotesk Variable
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
            Max Miedinger 1957. A universal grotesque sans-serif featuring uniform optical stroke weight, closed apertures, and horizontal terminal cuts.
          </p>
        </header>

        {/* Interactive Font Weight & Size Axis Sliders */}
        <div className="p-6 bg-white border border-neutral-300 rounded-2xl shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono font-bold">
                <span>WEIGHT AXIS</span>
                <span>{weight}</span>
              </div>
              <input
                type="range"
                min="100"
                max="900"
                step="50"
                value={weight}
                onChange={e => setWeight(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono font-bold">
                <span>POINT SIZE</span>
                <span>{fontSize} PX</span>
              </div>
              <input
                type="range"
                min="24"
                max="72"
                value={fontSize}
                onChange={e => setFontSize(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
          </div>

          {/* Dynamic Pangram Preview */}
          <div
            style={{ fontWeight: weight, fontSize: `${fontSize}px` }}
            className="p-6 bg-[#F3F3F0] rounded-xl text-black leading-tight border border-neutral-200 overflow-x-hidden"
          >
            The quick brown fox jumps over the lazy dog.
          </div>
        </div>

        {/* Character Glyph Set */}
        <div className="p-6 bg-white border border-neutral-300 rounded-2xl space-y-2">
          <span className="text-xs font-mono font-bold text-neutral-500 uppercase">GLYPH CHARACTER MATRIX (BASIC LATIN)</span>
          <div className="font-mono text-base tracking-widest text-neutral-800 break-words leading-loose">
            A B C D E F G H I J K L M N O P Q R S T U V W X Y Z<br />
            a b c d e f g h i j k l m n o p q r s t u v w x y z<br />
            0 1 2 3 4 5 6 7 8 9 ! @ # $ % ^ & * ( ) _ + = - [ ]
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="type-specimen" />
    </div>
  );
};
