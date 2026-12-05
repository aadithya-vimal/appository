"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Landmark, 
  Sparkles, 
  Compass, 
  Layers, 
  Maximize2, 
  RotateCw, 
  Volume2, 
  ShieldCheck, 
  Info,
  Calendar,
  Search
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DigitalMuseumProps {
  isStandalone?: boolean;
}

export const VirtualAntiquitiesDigitalMuseumWebsite: React.FC<DigitalMuseumProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedArtifact, setSelectedArtifact] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(45);
  const [isAudioGuideActive, setIsAudioGuideActive] = useState(false);

  const artifacts = [
    {
      id: "MUS-091",
      title: "Bronze Astrolabe of Antikythera",
      era: "Late Hellenistic Period (c. 150 BCE)",
      origin: "Rhodes, Aegean Sea",
      material: "Cast Bronze with Astronomical Inscriptions",
      dimensions: "31.5 × 19.0 × 10.0 cm",
      excavation: "1901 Antikythera Shipwreck Expedition",
      desc: "An extraordinarily sophisticated analog computing device designed to predict astronomical positions, eclipses, and lunar phases with 37 differential bronze gears.",
      gradient: "from-amber-900 via-yellow-950 to-black",
      provenance: "Digitally scanned via Micro-Computed Tomography (CT) at 50-micron resolution."
    },
    {
      id: "MUS-092",
      title: "Lapis Lazuli Cylinder Seal of Ur",
      era: "Early Dynastic IIIa (c. 2600 BCE)",
      origin: "Royal Cemetery of Ur, Mesopotamia",
      material: "Intaglio Carved Lapis Lazuli & Gold Cap",
      dimensions: "4.8 × 2.1 cm",
      excavation: "1928 Sir Leonard Woolley Excavation",
      desc: "Carved with banquet scenes depicting Queen Puabi receiving offerings, accompanied by cuneiform dedicatory registers.",
      gradient: "from-blue-950 via-indigo-950 to-black",
      provenance: "Preserved in the British Museum Digital Consortium."
    },
    {
      id: "MUS-093",
      title: "Obsidian Mirror of Tezcatlipoca",
      era: "Postclassic Mesoamerica (c. 1350–1521 CE)",
      origin: "Valley of Mexico",
      material: "High-Polished Volcanic Glass (Obsidian)",
      dimensions: "22.4 cm diameter",
      excavation: "Tenochtitlan Sacred Precinct Survey",
      desc: "A scrying mirror associated with the Aztec deity Tezcatlipoca ('Smoking Mirror'), used in ceremonial divination and astral observations.",
      gradient: "from-neutral-900 via-stone-900 to-black",
      provenance: "3D Photogrammetry model synthesized from 480 polarized captures."
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#0c0d10] text-[#e2e4ea] font-serif antialiased selection:bg-amber-700 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="digital-museum" isStandalone={isStandalone} />
      <div id="hero">
      {/* Museum Masthead */}
      <header className="border-b border-neutral-800 bg-[#0c0d10]/95 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Landmark className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest uppercase text-white font-sans">
              MUSEUM OF DIGITAL ANTIQUITIES
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
              GLOBAL 3D CONSERVATION &amp; HERITAGE ARCHIVE
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-6 text-xs font-sans uppercase tracking-wider text-neutral-400">
          <span className="hover:text-white cursor-pointer">Collections</span>
          <span className="hover:text-white cursor-pointer">Excavations</span>
          <span className="hover:text-white cursor-pointer">3D Research</span>
          <span className="hover:text-white cursor-pointer">Conservation</span>
        </div>

        <button 
          onClick={() => setIsAudioGuideActive(!isAudioGuideActive)}
          className={`px-4 py-1.5 rounded text-xs font-mono uppercase tracking-wider flex items-center space-x-1.5 transition-all ${
            isAudioGuideActive ? "bg-amber-500 text-black font-bold" : "bg-neutral-900 border border-neutral-700 text-neutral-300"
          }`}
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>AUDIO GUIDE: {isAudioGuideActive ? "PLAYING" : "OFF"}</span>
        </button>
      </header>

      {/* Main Exhibition Hall */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <section className="border border-neutral-800 bg-neutral-950/80 rounded-xl p-6 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* 3D Photogrammetric Artifact Simulator */}
            <div className="lg:col-span-6 space-y-4">
              <div className={`w-full aspect-square rounded-xl bg-gradient-to-tr ${artifacts[selectedArtifact].gradient} border border-neutral-800 p-6 flex flex-col justify-between relative shadow-2xl overflow-hidden group`}>
                <div className="flex justify-between items-start text-xs font-mono text-neutral-400">
                  <span className="bg-black/60 px-2.5 py-1 rounded backdrop-blur">
                    {artifacts[selectedArtifact].id}
                  </span>
                  <span className="bg-black/60 px-2.5 py-1 rounded backdrop-blur">
                    PHOTOGRAMMETRY 3D
                  </span>
                </div>

                {/* Rotating Artifact Mesh Simulation */}
                <div className="flex flex-col items-center justify-center my-auto text-center">
                  <div 
                    className="w-40 h-40 rounded-full border-2 border-dashed border-amber-500/40 p-4 transition-transform duration-75 flex items-center justify-center"
                    style={{ transform: `rotate(${rotationAngle}deg)` }}
                  >
                    <Landmark className="w-16 h-16 text-amber-400 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                  </div>
                  <div className="text-[10px] font-mono text-neutral-400 mt-4 uppercase tracking-widest">
                    DRAG OR ROTATE SLIDER TO INSPECT ARTIFACT
                  </div>
                </div>

                <div className="text-center font-mono text-xs text-neutral-400 bg-black/60 p-2 rounded backdrop-blur">
                  DIMENSIONS: {artifacts[selectedArtifact].dimensions}
                </div>
              </div>

              {/* Angle Control */}
              <div className="bg-neutral-900/60 border border-neutral-800 p-3 rounded-lg flex items-center space-x-3 text-xs font-mono text-neutral-400">
                <RotateCw className="w-4 h-4 text-amber-400 shrink-0" />
                <span>ROTATION:</span>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={rotationAngle}
                  onChange={(e) => setRotationAngle(Number(e.target.value))}
                  className="flex-1 accent-amber-500 bg-neutral-800 h-1.5 rounded cursor-pointer"
                />
                <span className="text-amber-400 font-bold">{rotationAngle}°</span>
              </div>
            </div>

            {/* Artifact Curatorial Metadata */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-mono text-amber-400 uppercase tracking-widest font-semibold">
                  {artifacts[selectedArtifact].era}
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-tight mt-1">
                  {artifacts[selectedArtifact].title}
                </h2>
                <p className="text-xs font-mono text-neutral-400 mt-1">
                  Origin: {artifacts[selectedArtifact].origin}
                </p>
              </div>

              <div className="border-y border-neutral-800 py-4 space-y-2 text-xs font-mono text-neutral-300">
                <div>MATERIAL: <strong className="text-white">{artifacts[selectedArtifact].material}</strong></div>
                <div>EXCAVATION: <strong className="text-neutral-400">{artifacts[selectedArtifact].excavation}</strong></div>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 font-sans font-light leading-relaxed">
                {artifacts[selectedArtifact].desc}
              </p>

              {/* Provenance Box */}
              <div className="bg-neutral-900/40 border border-neutral-800 p-4 rounded text-xs font-mono text-neutral-400 space-y-1">
                <div className="flex items-center space-x-1 text-amber-400 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>AUTHENTICATED DIGITAL CONSERVATION</span>
                </div>
                <p className="text-[11px] text-neutral-400">{artifacts[selectedArtifact].provenance}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Artifact Gallery Index */}
        <section className="space-y-4">
          <div className="flex justify-between items-end border-b border-neutral-800 pb-3">
            <h3 className="text-xl font-serif text-white">Permanent Collection Gallery</h3>
            <span className="text-xs font-mono text-neutral-500">3 OBJECTS CATALOGUED</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {artifacts.map((art, idx) => (
              <div
                key={art.id}
                onClick={() => setSelectedArtifact(idx)}
                className={`p-5 rounded-lg border cursor-pointer transition-all ${
                  selectedArtifact === idx
                    ? "bg-neutral-900 border-amber-500 shadow-xl ring-1 ring-amber-500/40"
                    : "bg-neutral-950 border-neutral-800/80 hover:border-neutral-700"
                }`}
              >
                <div className="flex justify-between items-center text-xs font-mono text-neutral-500 mb-2">
                  <span>{art.id}</span>
                  <span className="text-amber-400">{art.era.split(" ")[0]}</span>
                </div>
                <h4 className="text-base font-serif font-bold text-white mb-1 line-clamp-1">{art.title}</h4>
                <p className="text-xs font-sans text-neutral-400 line-clamp-2">{art.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="digital-museum" footerNote={"© 2026 INTERNATIONAL CONSORTIUM FOR DIGITAL ANTIQUITIES // UNESCO HERITAGE PARTNER"} />
    </div>
  );
};
