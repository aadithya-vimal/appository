"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Camera, 
  Maximize2, 
  Sliders, 
  Sparkles, 
  Grid, 
  Image as ImageIcon, 
  Eye,
  Download,
  Info,
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PhotographyProps {
  isStandalone?: boolean;
}

export const MediumFormatEditorialPhotographyWebsite: React.FC<PhotographyProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [viewMode, setViewMode] = useState<"gallery" | "contact-sheet">("gallery");

  const photos = [
    {
      id: "FRAME-01",
      title: "Solitude in Svalbard",
      series: "Arctic Lithosphere",
      location: "Spitsbergen, Norway (78° N)",
      year: "2026",
      camera: "Hasselblad H6D-100c",
      lens: "HC 3,5/50mm II",
      exif: { iso: "64", aperture: "ƒ/8.0", shutter: "1/250s", focal: "50mm" },
      filmStock: "100 MP CMOS Digital Sensor",
      gradient: "from-slate-800 via-blue-950 to-black"
    },
    {
      id: "FRAME-02",
      title: "Monolithic Shadow",
      series: "Brutalist Tokyo",
      location: "Ginza, Tokyo",
      year: "2025",
      camera: "Leica S3 Medium Format",
      lens: "Summarit-S 70mm f/2.5 ASPH",
      exif: { iso: "100", aperture: "ƒ/4.0", shutter: "1/500s", focal: "70mm" },
      filmStock: "Kodak Tri-X 400 Emulation",
      gradient: "from-neutral-800 via-neutral-900 to-black"
    },
    {
      id: "FRAME-03",
      title: "Sahara Salt Geometries",
      series: "Mineral Horizons",
      location: "Danakil Depression, Ethiopia",
      year: "2025",
      camera: "Phase One IQ4 150MP",
      lens: "Schneider Kreuznach 35mm LS",
      exif: { iso: "50", aperture: "ƒ/11.0", shutter: "1/125s", focal: "35mm" },
      filmStock: "151 MP BSI Sensor",
      gradient: "from-amber-950 via-stone-900 to-black"
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#070709] text-neutral-200 font-sans antialiased selection:bg-neutral-100 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="photography" isStandalone={isStandalone} />
      <div id="hero">
      {/* Photo Studio Navigation */}
      <header className="border-b border-neutral-800/80 bg-[#070709]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-7 w-7 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs">
            <Camera className="w-3.5 h-3.5" />
          </div>
          <div>
            <h1 className="text-sm font-serif font-bold tracking-widest uppercase text-white">
              LUKAS KAUFMANN
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
              MEDIUM FORMAT &amp; ARCHITECTURAL PHOTOGRAPHY
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center space-x-2 bg-neutral-900 border border-neutral-800 p-1 rounded font-mono text-xs">
          <button
            onClick={() => setViewMode("gallery")}
            className={`px-3 py-1 rounded text-xs transition-all ${
              viewMode === "gallery" ? "bg-white text-black font-bold" : "text-neutral-400 hover:text-white"
            }`}
          >
            HERO EXHIBITION
          </button>
          <button
            onClick={() => setViewMode("contact-sheet")}
            className={`px-3 py-1 rounded text-xs transition-all ${
              viewMode === "contact-sheet" ? "bg-white text-black font-bold" : "text-neutral-400 hover:text-white"
            }`}
          >
            CONTACT SHEET
          </button>
        </div>

        <button className="px-4 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 font-mono text-xs uppercase tracking-wider rounded transition-all">
          PRINT SHOP
        </button>
      </header>

      {/* Main Photographic Stage */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {viewMode === "gallery" ? (
          <section className="space-y-6">
            {/* Primary High-Res Frame Display */}
            <div className={`w-full aspect-[16/10] rounded-xl bg-gradient-to-br ${photos[selectedPhoto].gradient} border border-neutral-800 p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group`}>
              {/* Corner Watermarks */}
              <div className="flex justify-between items-start text-xs font-mono text-neutral-400 bg-black/40 backdrop-blur px-3 py-1.5 rounded w-fit border border-neutral-800">
                <span>{photos[selectedPhoto].id} // {photos[selectedPhoto].series}</span>
              </div>

              {/* Center Focus Art */}
              <div className="text-center py-12">
                <div className="text-3xl sm:text-5xl font-serif text-white/90 drop-shadow-md">
                  {photos[selectedPhoto].title}
                </div>
                <div className="text-xs font-mono text-neutral-400 mt-2 uppercase tracking-widest">
                  {photos[selectedPhoto].location}
                </div>
              </div>

              {/* Camera EXIF Telemetry Bar */}
              <div className="flex flex-wrap justify-between items-center bg-black/70 backdrop-blur-md border border-neutral-800 p-3 rounded-lg text-xs font-mono text-neutral-300 gap-3">
                <div className="flex items-center space-x-2">
                  <Camera className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="font-bold text-white">{photos[selectedPhoto].camera}</span>
                  <span className="text-neutral-500">•</span>
                  <span>{photos[selectedPhoto].lens}</span>
                </div>

                <div className="flex items-center space-x-4 text-neutral-400">
                  <span>ISO: <strong className="text-white">{photos[selectedPhoto].exif.iso}</strong></span>
                  <span>APERTURE: <strong className="text-white">{photos[selectedPhoto].exif.aperture}</strong></span>
                  <span>SHUTTER: <strong className="text-white">{photos[selectedPhoto].exif.shutter}</strong></span>
                  <span>FOCAL: <strong className="text-white">{photos[selectedPhoto].exif.focal}</strong></span>
                </div>
              </div>
            </div>

            {/* Frame Selector Thumbnails */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPhoto(idx)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedPhoto === idx
                      ? "bg-neutral-900 border-white shadow-lg ring-1 ring-white"
                      : "bg-neutral-950 border-neutral-800 hover:border-neutral-700"
                  }`}
                >
                  <div className={`w-full aspect-[16/9] rounded bg-gradient-to-br ${photo.gradient} border border-neutral-700 mb-3 flex items-center justify-center text-xs font-serif text-neutral-300`}>
                    {photo.id}
                  </div>
                  <h4 className="text-sm font-serif text-white font-medium">{photo.title}</h4>
                  <p className="text-xs font-mono text-neutral-400 mt-0.5">{photo.location}</p>
                </div>
              ))}
            </div>
          </section>
        ) : (
          /* Contact Sheet Mode */
          <section className="p-8 border border-neutral-800 bg-neutral-950 rounded-xl space-y-6">
            <div className="flex justify-between items-center text-xs font-mono text-neutral-500 border-b border-neutral-800 pb-3">
              <span>CONTACT SHEET // PROOF ROLL #44</span>
              <span>120 KODAK 400TX BLACK &amp; WHITE</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {photos.concat(photos).map((p, i) => (
                <div key={i} className="border-2 border-dashed border-neutral-800 p-3 bg-black space-y-2">
                  <div className={`w-full aspect-square bg-gradient-to-br ${p.gradient} flex items-center justify-center text-xs font-mono text-neutral-500`}>
                    FRAME {i + 1}A
                  </div>
                  <div className="text-[10px] font-mono text-neutral-400 flex justify-between">
                    <span>{p.camera.split(" ")[0]}</span>
                    <span>{p.exif.aperture}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="photography" footerNote={"© 2026 LUKAS KAUFMANN ATELIER // ALL RIGHTS RESERVED • BERLIN & OSLO"} />
    </div>
  );
};
