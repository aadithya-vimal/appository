"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const NinetiesWebWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#C0C0C0] text-[#000000] font-serif selection:bg-blue-800 selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-3 left-3 z-50 px-2 py-1 bg-[#D4D0C8] border-2 border-t-white border-l-white border-b-black border-r-black text-black text-xs font-sans font-bold"
        >
          ← APPOSITORY // HTML-1995
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-6 bg-white border-4 border-t-white border-l-white border-b-[#808080] border-r-[#808080] p-6 sm:p-10 shadow-md">
        <header className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-bold text-black border-b-2 border-black pb-2">
            NCSA Mosaic: The World Wide Web Project
          </h1>
          <p className="text-sm italic text-neutral-700">
            A distributed hypermedia system originating at CERN, Geneva.
          </p>
        </header>

        <hr className="border-t-2 border-b-2 border-t-[#808080] border-b-white my-4" />

        <div className="space-y-4 text-sm leading-relaxed">
          <p>
            Welcome to the World-Wide Web! This is a wide-area hypermedia information initiative aiming to give universal access to a large universe of documents.
          </p>

          <h2 className="text-xl font-bold pt-2">Available Hypertext Services:</h2>
          <ul className="list-disc pl-8 space-y-1 text-blue-800">
            <li><a href="#" className="underline hover:text-red-700">Everything there is online about W3</a></li>
            <li><a href="#" className="underline hover:text-red-700">Executive Summary of the project</a></li>
            <li><a href="#" className="underline hover:text-red-700">List of W3 servers by geographic region</a></li>
            <li><a href="#" className="underline hover:text-red-700">Technical Documentation and RFC Specifications</a></li>
          </ul>

          <h2 className="text-xl font-bold pt-2">Browser Compatibility Note:</h2>
          <table className="w-full border-4 border-t-white border-l-white border-b-black border-r-black text-xs bg-[#E8E8E8]">
            <thead>
              <tr className="border-b-2 border-black bg-[#D4D0C8]">
                <th className="p-2 text-left">BROWSER</th>
                <th className="p-2 text-left">PLATFORM</th>
                <th className="p-2 text-left">HTML LEVEL</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-neutral-400">
                <td className="p-2">NCSA Mosaic 2.0</td>
                <td className="p-2">X11 / Motif / Win32</td>
                <td className="p-2">HTML 2.0 Compliant</td>
              </tr>
              <tr className="border-b border-neutral-400">
                <td className="p-2">Lynx 2.4</td>
                <td className="p-2">VT100 Terminal</td>
                <td className="p-2">Text-Only Mode</td>
              </tr>
              <tr>
                <td className="p-2">Netscape 1.1N</td>
                <td className="p-2">Macintosh / PC</td>
                <td className="p-2">Extensions Enabled</td>
              </tr>
            </tbody>
          </table>
        </div>

        <hr className="border-t-2 border-b-2 border-t-[#808080] border-b-white my-4" />

        <footer className="text-xs text-neutral-600 space-y-1">
          <div>Maintained by the Webmaster. Last modified: September 14, 1995.</div>
          <div>CERN — European Organization for Nuclear Research.</div>
        </footer>
      </div>
    </div>
  );
};
