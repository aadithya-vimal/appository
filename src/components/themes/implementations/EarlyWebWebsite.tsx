"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface EarlyWebWebsiteProps {
  isStandalone?: boolean;
}

export const EarlyWebWebsite: React.FC<EarlyWebWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [visitorCount, setVisitorCount] = useState(4821);

  return (
    <div className="relative min-h-screen w-full bg-[#C0C0C0] text-[#000000] font-serif selection:bg-[#000080] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="early-web" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-3xl mx-auto space-y-6">
        <header className="border-b-2 border-black pb-4 text-center space-y-2">
          <h1 className="text-3xl sm:text-5xl font-serif font-black text-black">
            The World Wide Web Project
          </h1>
          <p className="text-xs font-serif italic text-[#333]">
            A wide-area hypermedia information retrieval initiative aiming to give universal access to a large universe of documents.
          </p>
          <div className="p-1 bg-black text-[#00FF00] font-mono text-xs inline-block">
            *** VISITOR NO. 00{visitorCount} ***
          </div>
        </header>

        {/* Unstyled Hypertext Link Index */}
        <div className="space-y-4 text-sm font-serif">
          <p>
            Everything there is online about W3 is linked directly or indirectly to this document, including an <a href="#" className="text-blue-800 underline hover:text-red-700">executive summary</a> of the project, Mailing lists , Policy , November's  W3 news , Frequently Asked Questions .
          </p>

          <hr className="border-t-2 border-[#808080]" />

          <dl className="space-y-3">
            <dt className="font-bold text-base">
              <a href="#" className="text-blue-800 underline hover:text-red-700">What's out there?</a>
            </dt>
            <dd className="pl-4 text-xs text-[#222]">
              Pointers to the world's online information, subjects , W3 servers, etc.
            </dd>

            <dt className="font-bold text-base">
              <a href="#" className="text-blue-800 underline hover:text-red-700">Help</a>
            </dt>
            <dd className="pl-4 text-xs text-[#222]">
              On the browser you are using and line mode browser documentation.
            </dd>

            <dt className="font-bold text-base">
              <a href="#" className="text-blue-800 underline hover:text-red-700">Software Products</a>
            </dt>
            <dd className="pl-4 text-xs text-[#222]">
              A list of W3 project components (servers, browsers, code libraries).
            </dd>
          </dl>

          <hr className="border-t-2 border-[#808080]" />

          <div className="text-center text-xs font-mono text-[#555]">
            [ TIM BERNERS-LEE · CERN DIVISION DE PHYSIQUE THEORIQUE 1993 ]
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="early-web" />
    </div>
  );
};
