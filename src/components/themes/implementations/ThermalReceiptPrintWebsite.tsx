"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Receipt, Barcode, CheckCircle2 } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ThermalReceiptPrintWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#E5E5E0] text-[#1A1A1A] font-mono selection:bg-[#1A1A1A] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="receipt" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* 80mm receipt ribbon container */}
      <div className="max-w-md mx-auto space-y-6">
        {/* Receipt paper card with zigzag torn top */}
        <div className="bg-[#FAF9F5] p-8 sm:p-10 space-y-6 shadow-xl border border-neutral-300 relative">
          <div className="text-center space-y-2 border-b-2 border-dashed border-neutral-400 pb-6">
            <h1 className="text-2xl font-black uppercase tracking-wider text-black">
              APPOSITORY STORE #402
            </h1>
            <p className="text-xs text-neutral-600">
              742 EVERGREEN TERRACE · SECTOR 7G<br />
              TEL: (555) 019-2834 · TAX ID: 94-8849201
            </p>
            <div className="text-[11px] text-neutral-500 font-bold pt-1">
              DATE: 2026-08-30 // TIME: 11:05:22 // CASHIER: ANNA K.
            </div>
          </div>

          {/* Itemized Line Items */}
          <div className="space-y-3 text-xs border-b-2 border-dashed border-neutral-400 pb-6">
            {[
              { item: "MONO-SPACED FONT PACK", qty: 1, price: "$24.00" },
              { item: "THERMAL PAPER ROLL (80MM)", qty: 3, price: "$18.00" },
              { item: "SERRATED CUTTER HEAD", qty: 1, price: "$45.00" },
              { item: "BARCODE SCANNER LASER", qty: 1, price: "$89.00" },
            ].map((line, i) => (
              <div key={i} className="flex justify-between items-center">
                <div>
                  <div className="font-bold text-black">{line.item}</div>
                  <div className="text-[10px] text-neutral-500">QTY {line.qty} @ REGULAR PRICE</div>
                </div>
                <div className="font-bold text-black">{line.price}</div>
              </div>
            ))}
          </div>

          {/* Subtotal, Tax & Total */}
          <div className="space-y-1 text-xs border-b-2 border-dashed border-neutral-400 pb-6">
            <div className="flex justify-between text-neutral-600">
              <span>SUBTOTAL</span>
              <span>$176.00</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>SALES TAX (8.875%)</span>
              <span>$15.62</span>
            </div>
            <div className="flex justify-between text-base font-black text-black pt-2">
              <span>TOTAL USD</span>
              <span>$191.62</span>
            </div>
            <div className="flex justify-between text-[11px] text-neutral-500 pt-1">
              <span>PAYMENT METHOD</span>
              <span>VISA CONTACTLESS (**** 4829)</span>
            </div>
          </div>

          {/* Barcode & Footer Message */}
          <div className="text-center space-y-3 pt-2">
            <div className="font-mono text-xl tracking-[0.3em] font-black py-2 bg-neutral-100 border border-neutral-300">
              ||| | ||||| || |||| ||| |||| |
            </div>
            <div className="text-[10px] text-neutral-500 font-bold tracking-widest">
              ORDER REF: #9948-2841-0028
            </div>
            <p className="text-[11px] text-neutral-600 font-medium">
              THANK YOU FOR VISITING APPOSITORY!<br />
              KEEP THIS RECEIPT FOR 30-DAY RETURNS.
            </p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="receipt" />
    </div>
  );
};
