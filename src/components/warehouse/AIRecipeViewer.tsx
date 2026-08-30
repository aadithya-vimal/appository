"use client";

import React, { useState } from "react";
import { AIRecipe } from "@/types/theme";
import { Copy, Check, AlertTriangle } from "lucide-react";

interface AIRecipeViewerProps {
  recipe?: AIRecipe;
  themeName: string;
}

export const AIRecipeViewer: React.FC<AIRecipeViewerProps> = ({ recipe, themeName }) => {
  const [copied, setCopied] = useState(false);

  if (!recipe) {
    return (
      <div className="p-8 text-center text-gray-500 dark:text-[#8B949E] font-mono text-xs border border-gray-200 dark:border-[#30363D] rounded-lg bg-white dark:bg-[#161B22]">
        No AI Recipe configured for this theme.
      </div>
    );
  }

  const handleCopy = () => {
    const fullMarkdownRecipe = `# ${themeName} — Canonical AI Recipe Specification
Source: Appository

## 01. Design Philosophy
${recipe.designPhilosophy}

## 02. Visual Direction
${recipe.visualDirection}

## 03. Color System
- Background: ${recipe.colorSystem.background}
- Foreground: ${recipe.colorSystem.foreground}
- Surfaces: ${recipe.colorSystem.surfaces}
- Accents: ${recipe.colorSystem.accents}
- Borders: ${recipe.colorSystem.borders}
- Ambient Glows: ${recipe.colorSystem.glows}

## 04. Typography
- Display: ${recipe.typography.display}
- Body: ${recipe.typography.body}
- Hierarchy: ${recipe.typography.hierarchy}
- Letter Spacing: ${recipe.typography.letterSpacing}

## 05. Layout & Spatial Density
- Grid: ${recipe.layout.grid}
- Spacing: ${recipe.layout.spacing}
- Composition: ${recipe.layout.composition}
- Density: ${recipe.layout.density}

## 06. Surfaces & Optical Physics
- Backdrop Filter: ${recipe.surfaces.backdropFilter}
- Translucency Alpha: ${recipe.surfaces.transparency}
- Specular Borders: ${recipe.surfaces.borders}
- Depth & Z-Indices: ${recipe.surfaces.depth}
- Specular Reflections: ${recipe.surfaces.specularReflections}

## 07. Component Rules
- Navigation: ${recipe.components.navigation}
- Cards: ${recipe.components.cards}
- Buttons: ${recipe.components.buttons}
- Modals: ${recipe.components.modals}
- Inputs: ${recipe.components.inputs}
- Data Surfaces: ${recipe.components.dataSurfaces}

## 08. Interaction & Motion
- Hover Behavior: ${recipe.interaction.hoverBehavior}
- Motion: ${recipe.interaction.motion}
- Microinteractions: ${recipe.interaction.microinteractions}
- Scroll Behavior: ${recipe.interaction.scroll}

## 09. Responsive Behavior
- Mobile: ${recipe.responsiveBehavior.mobile}
- Tablet: ${recipe.responsiveBehavior.tablet}
- Desktop: ${recipe.responsiveBehavior.desktop}

## 10. Accessibility Constraints
${recipe.accessibility.map((a) => `- ${a}`).join("\n")}

## 11. Explicit Anti-Patterns (Things to Avoid)
${recipe.avoid.map((v) => `- ${v}`).join("\n")}

---
### Master Prompt for AI Coding Agents:
${recipe.rawPrompt}
`;

    navigator.clipboard.writeText(fullMarkdownRecipe);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-[#161B22] text-left border border-gray-200 dark:border-[#30363D] rounded-lg overflow-hidden shadow-none font-sans transition-colors duration-200">
      {/* Top action header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6 bg-white dark:bg-[#161B22] border-b border-gray-200 dark:border-[#30363D]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-[#F0F6FC] tracking-tight">
              {themeName} — AI Specification Matrix
            </h2>
            <span className="bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 text-xs font-semibold px-2 py-0.5 rounded-md">
              AI Ready
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-[#8B949E] mt-1">
            Structured design system specification for Claude, Cursor, Copilot & Gemini.
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-md transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-sm"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copied Recipe</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy AI Recipe</span>
            </>
          )}
        </button>
      </div>

      {/* Main Recipe Content in Flat Color Blocks */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 bg-white dark:bg-[#0D1117] text-gray-800 dark:text-[#C9D1D9]">
        {/* Master Prompt Callout */}
        <div className="rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-[#30363D] pb-2">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              00. Master System Prompt
            </span>
            <span className="text-xs font-medium text-gray-500 dark:text-[#8B949E] bg-white dark:bg-[#0D1117] border border-gray-200 dark:border-[#30363D] px-2 py-0.5 rounded">
              Ready to Paste
            </span>
          </div>
          <pre className="p-4 bg-gray-900 dark:bg-[#010409] text-gray-100 font-mono text-xs whitespace-pre-wrap leading-relaxed rounded-md overflow-x-auto border border-transparent dark:border-[#30363D]">
            {recipe.rawPrompt}
          </pre>
        </div>

        {/* Section 01 & 02: Philosophy & Direction */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-2">
            <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">01.</span>
              <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
                Design Philosophy
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-gray-600 dark:text-[#8B949E]">
              {recipe.designPhilosophy}
            </p>
          </div>

          <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-2">
            <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">02.</span>
              <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
                Visual Direction
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-gray-600 dark:text-[#8B949E]">
              {recipe.visualDirection}
            </p>
          </div>
        </div>

        {/* Section 03: Color System */}
        <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-3">
          <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">03.</span>
            <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
              Color System & Calibration
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <div className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Background</div>
              <div className="text-gray-900 dark:text-[#F0F6FC] font-mono text-[11px] mt-1">{recipe.colorSystem.background}</div>
            </div>
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <div className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Foreground</div>
              <div className="text-gray-900 dark:text-[#F0F6FC] font-mono text-[11px] mt-1">{recipe.colorSystem.foreground}</div>
            </div>
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <div className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Surfaces</div>
              <div className="text-gray-900 dark:text-[#F0F6FC] font-mono text-[11px] mt-1">{recipe.colorSystem.surfaces}</div>
            </div>
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <div className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Accents</div>
              <div className="text-gray-900 dark:text-[#F0F6FC] font-mono text-[11px] mt-1">{recipe.colorSystem.accents}</div>
            </div>
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <div className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Borders</div>
              <div className="text-gray-900 dark:text-[#F0F6FC] font-mono text-[11px] mt-1">{recipe.colorSystem.borders}</div>
            </div>
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <div className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Ambient Glows</div>
              <div className="text-gray-900 dark:text-[#F0F6FC] font-mono text-[11px] mt-1">{recipe.colorSystem.glows}</div>
            </div>
          </div>
        </div>

        {/* Section 04 & 05: Typography & Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">04.</span>
              <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
                Typography
              </h3>
            </div>
            <div className="space-y-2 text-xs">
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Display:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.typography.display}</span></div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Body:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.typography.body}</span></div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Hierarchy:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.typography.hierarchy}</span></div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Tracking:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.typography.letterSpacing}</span></div>
            </div>
          </div>

          <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">05.</span>
              <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
                Layout
              </h3>
            </div>
            <div className="space-y-2 text-xs">
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Grid:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.layout.grid}</span></div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Spacing:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.layout.spacing}</span></div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Composition:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.layout.composition}</span></div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Density:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.layout.density}</span></div>
            </div>
          </div>
        </div>

        {/* Section 06: Surfaces */}
        <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-3">
          <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">06.</span>
            <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
              Surfaces & Optics
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <span className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Backdrop Filter</span>
              <p className="text-gray-900 dark:text-[#F0F6FC] font-medium mt-1">{recipe.surfaces.backdropFilter}</p>
            </div>
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <span className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Alpha Transparency</span>
              <p className="text-gray-900 dark:text-[#F0F6FC] font-medium mt-1">{recipe.surfaces.transparency}</p>
            </div>
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <span className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Specular Borders</span>
              <p className="text-gray-900 dark:text-[#F0F6FC] font-medium mt-1">{recipe.surfaces.borders}</p>
            </div>
            <div className="p-3 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <span className="text-[11px] font-semibold text-gray-500 dark:text-[#8B949E]">Layered Depth</span>
              <p className="text-gray-900 dark:text-[#F0F6FC] font-medium mt-1">{recipe.surfaces.depth}</p>
            </div>
          </div>
        </div>

        {/* Section 07: Component Rules */}
        <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-3">
          <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">07.</span>
            <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
              Component Rules
            </h3>
          </div>
          <div className="space-y-2 text-xs">
            <div className="p-2.5 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Navigation:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.components.navigation}</span>
            </div>
            <div className="p-2.5 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Cards:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.components.cards}</span>
            </div>
            <div className="p-2.5 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Buttons:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.components.buttons}</span>
            </div>
            <div className="p-2.5 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Modals:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.components.modals}</span>
            </div>
            <div className="p-2.5 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Inputs:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.components.inputs}</span>
            </div>
            <div className="p-2.5 bg-white dark:bg-[#0D1117] rounded-md border border-gray-200 dark:border-[#30363D]">
              <strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Data Surfaces:</strong> <span className="text-gray-600 dark:text-[#8B949E]">{recipe.components.dataSurfaces}</span>
            </div>
          </div>
        </div>

        {/* Section 08 & 09: Interaction & Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-2">
            <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">08.</span>
              <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
                Interaction & Motion
              </h3>
            </div>
            <div className="space-y-1.5 text-xs text-gray-600 dark:text-[#8B949E]">
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Hover:</strong> {recipe.interaction.hoverBehavior}</div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Motion:</strong> {recipe.interaction.motion}</div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Microinteractions:</strong> {recipe.interaction.microinteractions}</div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Scroll:</strong> {recipe.interaction.scroll}</div>
            </div>
          </div>

          <div className="p-5 rounded-lg bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-2">
            <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#30363D] pb-2">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">09.</span>
              <h3 className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
                Responsive Behavior
              </h3>
            </div>
            <div className="space-y-1.5 text-xs text-gray-600 dark:text-[#8B949E]">
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Mobile:</strong> {recipe.responsiveBehavior.mobile}</div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Tablet:</strong> {recipe.responsiveBehavior.tablet}</div>
              <div><strong className="text-gray-900 dark:text-[#F0F6FC] font-semibold">Desktop:</strong> {recipe.responsiveBehavior.desktop}</div>
            </div>
          </div>
        </div>

        {/* Section 10: Accessibility */}
        <div className="p-5 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
          <div className="flex items-center gap-2 border-b border-emerald-200 dark:border-emerald-900/60 pb-2">
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">10.</span>
            <h3 className="text-xs font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
              Accessibility (WCAG AA/AAA)
            </h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-xs text-emerald-800 dark:text-emerald-300/90">
            {recipe.accessibility.map((rule, idx) => (
              <li key={idx}>{rule}</li>
            ))}
          </ul>
        </div>

        {/* Section 11: Explicit Anti-Patterns in Amber Block */}
        <div className="p-5 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 space-y-2">
          <div className="flex items-center gap-2 border-b border-amber-200 dark:border-amber-900/60 pb-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400">11.</span>
            <h3 className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider">
              Things to Avoid (Anti-Patterns)
            </h3>
          </div>
          <ul className="list-disc list-inside space-y-1.5 text-xs text-amber-800 dark:text-amber-300/90 font-medium">
            {recipe.avoid.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
