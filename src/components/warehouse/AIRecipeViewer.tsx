"use client";

import React, { useState } from "react";
import { AIRecipe } from "@/types/theme";
import { Copy, Check } from "lucide-react";

interface AIRecipeViewerProps {
  recipe?: AIRecipe;
  themeName: string;
}

function Section({
  num,
  title,
  children,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-gray-200 dark:border-[#30363D] rounded-md overflow-hidden">
      <div className="px-4 py-2 bg-gray-50 dark:bg-[#161B22] border-b border-gray-200 dark:border-[#30363D] flex items-baseline gap-2">
        <span className="text-[11px] font-mono text-gray-400 dark:text-gray-500">{num}</span>
        <h3 className="text-xs font-semibold text-gray-900 dark:text-[#F0F6FC]">{title}</h3>
      </div>
      <div className="p-4 text-xs text-gray-600 dark:text-[#8B949E] leading-relaxed space-y-2">
        {children}
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-2 gap-0.5">
      <span className="text-gray-400 dark:text-gray-500 sm:w-28 flex-shrink-0">{label}</span>
      <span className="text-gray-700 dark:text-[#C9D1D9] min-w-0 break-words">{value}</span>
    </div>
  );
}

export const AIRecipeViewer: React.FC<AIRecipeViewerProps> = ({ recipe, themeName }) => {
  const [copied, setCopied] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  if (!recipe) {
    return (
      <div className="h-full flex items-center justify-center text-xs text-gray-500 dark:text-[#8B949E]">
        No recipe available.
      </div>
    );
  }

  const handleCopy = () => {
    const markdown = `# ${themeName} — AI Recipe

## Design Philosophy
${recipe.designPhilosophy}

## Visual Direction
${recipe.visualDirection}

## Color System
- Background: ${recipe.colorSystem.background}
- Foreground: ${recipe.colorSystem.foreground}
- Surfaces: ${recipe.colorSystem.surfaces}
- Accents: ${recipe.colorSystem.accents}
- Borders: ${recipe.colorSystem.borders}
- Glows: ${recipe.colorSystem.glows}
- Restrictions: ${recipe.colorSystem.restrictions.join("; ")}

## Typography
- Display: ${recipe.typography.display}
- Body: ${recipe.typography.body}
- Hierarchy: ${recipe.typography.hierarchy}
- Letter Spacing: ${recipe.typography.letterSpacing}

## Layout
- Grid: ${recipe.layout.grid}
- Spacing: ${recipe.layout.spacing}
- Composition: ${recipe.layout.composition}
- Density: ${recipe.layout.density}

## Surfaces
- Backdrop Filter: ${recipe.surfaces.backdropFilter}
- Transparency: ${recipe.surfaces.transparency}
- Borders: ${recipe.surfaces.borders}
- Depth: ${recipe.surfaces.depth}
- Reflections: ${recipe.surfaces.specularReflections}

## Components
- Navigation: ${recipe.components.navigation}
- Cards: ${recipe.components.cards}
- Buttons: ${recipe.components.buttons}
- Modals: ${recipe.components.modals}
- Inputs: ${recipe.components.inputs}
- Data Surfaces: ${recipe.components.dataSurfaces}

## Interaction
- Hover: ${recipe.interaction.hoverBehavior}
- Motion: ${recipe.interaction.motion}
- Microinteractions: ${recipe.interaction.microinteractions}
- Scroll: ${recipe.interaction.scroll}

## Responsive
- Mobile: ${recipe.responsiveBehavior.mobile}
- Tablet: ${recipe.responsiveBehavior.tablet}
- Desktop: ${recipe.responsiveBehavior.desktop}

## Accessibility
${recipe.accessibility.map((a) => `- ${a}`).join("\n")}

## Avoid
${recipe.avoid.map((v) => `- ${v}`).join("\n")}

## Build Prompt
${recipe.rawPrompt}
`;
    try {
      navigator.clipboard?.writeText(markdown)?.catch(() => {});
    } catch {
      /* ignore clipboard error */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPrompt = () => {
    try {
      navigator.clipboard?.writeText(recipe.rawPrompt)?.catch(() => {});
    } catch {
      /* ignore clipboard error */
    }
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="h-full flex flex-col border border-gray-200 dark:border-[#30363D] rounded-md overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white dark:bg-[#161B22] border-b border-gray-200 dark:border-[#30363D]">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-[#F0F6FC] truncate">
            {themeName}
          </h2>
          <p className="text-[11px] text-gray-500 dark:text-[#8B949E]">
            Extracted from the shipped implementation
          </p>
        </div>
        <button
          onClick={handleCopy}
          className="px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-[#C9D1D9] border border-gray-200 dark:border-[#30363D] rounded-md hover:bg-gray-50 dark:hover:bg-[#0D1117] transition-colors flex items-center gap-1.5 flex-shrink-0"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied" : "Copy recipe"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white dark:bg-[#0D1117]">
        <section className="border border-gray-200 dark:border-[#30363D] rounded-md overflow-hidden">
          <div className="px-4 py-2 bg-gray-50 dark:bg-[#161B22] border-b border-gray-200 dark:border-[#30363D] flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="text-[11px] font-mono text-gray-400 dark:text-gray-500">00</span>
              <h3 className="text-xs font-semibold text-gray-900 dark:text-[#F0F6FC] truncate">
                Engineered build prompt
              </h3>
            </div>
            <button
              onClick={handleCopyPrompt}
              className="px-2.5 py-1 text-[11px] font-medium text-gray-700 dark:text-[#C9D1D9] border border-gray-200 dark:border-[#30363D] rounded hover:bg-white dark:hover:bg-[#0D1117] transition-colors flex items-center gap-1 flex-shrink-0"
            >
              {copiedPrompt ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedPrompt ? "Prompt copied" : "Copy prompt"}
            </button>
          </div>
          <pre className="p-4 bg-gray-950 text-gray-100 text-xs font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
            {recipe.rawPrompt}
          </pre>
        </section>

        <Section num="01" title="Design philosophy">
          <p>{recipe.designPhilosophy}</p>
        </Section>

        <Section num="02" title="Visual direction">
          <p>{recipe.visualDirection}</p>
        </Section>

        <Section num="03" title="Color system">
          <Row label="Background" value={recipe.colorSystem.background} />
          <Row label="Foreground" value={recipe.colorSystem.foreground} />
          <Row label="Surfaces" value={recipe.colorSystem.surfaces} />
          <Row label="Accents" value={recipe.colorSystem.accents} />
          <Row label="Borders" value={recipe.colorSystem.borders} />
          <Row label="Glows" value={recipe.colorSystem.glows} />
          <div className="pt-1 border-t border-gray-100 dark:border-[#21262D] mt-1">
            {recipe.colorSystem.restrictions.map((r, i) => (
              <div key={i} className="text-[11px] text-gray-500 dark:text-gray-500">
                — {r}
              </div>
            ))}
          </div>
        </Section>

        <Section num="04" title="Typography">
          <Row label="Display" value={recipe.typography.display} />
          <Row label="Body" value={recipe.typography.body} />
          <Row label="Hierarchy" value={recipe.typography.hierarchy} />
          <Row label="Tracking" value={recipe.typography.letterSpacing} />
        </Section>

        <Section num="05" title="Layout">
          <Row label="Grid" value={recipe.layout.grid} />
          <Row label="Spacing" value={recipe.layout.spacing} />
          <Row label="Composition" value={recipe.layout.composition} />
          <Row label="Density" value={recipe.layout.density} />
        </Section>

        <Section num="06" title="Surfaces">
          <Row label="Backdrop" value={recipe.surfaces.backdropFilter} />
          <Row label="Transparency" value={recipe.surfaces.transparency} />
          <Row label="Borders" value={recipe.surfaces.borders} />
          <Row label="Depth" value={recipe.surfaces.depth} />
          <Row label="Reflections" value={recipe.surfaces.specularReflections} />
        </Section>

        <Section num="07" title="Components">
          <Row label="Navigation" value={recipe.components.navigation} />
          <Row label="Cards" value={recipe.components.cards} />
          <Row label="Buttons" value={recipe.components.buttons} />
          <Row label="Modals" value={recipe.components.modals} />
          <Row label="Inputs" value={recipe.components.inputs} />
          <Row label="Data" value={recipe.components.dataSurfaces} />
        </Section>

        <Section num="08" title="Interaction">
          <Row label="Hover" value={recipe.interaction.hoverBehavior} />
          <Row label="Motion" value={recipe.interaction.motion} />
          <Row label="Micro" value={recipe.interaction.microinteractions} />
          <Row label="Scroll" value={recipe.interaction.scroll} />
        </Section>

        <Section num="09" title="Responsive">
          <Row label="Mobile" value={recipe.responsiveBehavior.mobile} />
          <Row label="Tablet" value={recipe.responsiveBehavior.tablet} />
          <Row label="Desktop" value={recipe.responsiveBehavior.desktop} />
        </Section>

        <Section num="10" title="Accessibility">
          <ul className="space-y-1">
            {recipe.accessibility.map((rule, i) => (
              <li key={i}>· {rule}</li>
            ))}
          </ul>
        </Section>

        <Section num="11" title="Avoid">
          <ul className="space-y-1">
            {recipe.avoid.map((item, i) => (
              <li key={i}>· {item}</li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
};
