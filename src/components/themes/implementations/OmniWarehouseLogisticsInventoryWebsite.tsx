"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Boxes, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  ArrowDownUp, 
  Truck, 
  Plus, 
  RefreshCw,
  PackageCheck,
  Barcode
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface InventoryProps {
  isStandalone?: boolean;
}

export const OmniWarehouseLogisticsInventoryWebsite: React.FC<InventoryProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterLowStock, setFilterLowStock] = useState(false);

  const inventoryItems = [
    { sku: "SKU-9941", name: "Titanium Hex Screws M4×12mm", bin: "AISLE-04 • BAY-B2", onHand: 4850, minThreshold: 1000, supplier: "Precision Fasteners Ltd", leadDays: 3, status: "IN STOCK" },
    { sku: "SKU-8812", name: "Brushless DC Motor 24V 450W", bin: "AISLE-08 • BAY-D1", onHand: 42, minThreshold: 50, supplier: "Apex Drives Inc", leadDays: 12, status: "LOW STOCK" },
    { sku: "SKU-7720", name: "Lithium Polymer Battery Pack 48V 15Ah", bin: "AISLE-12 • HAZMAT-1", onHand: 180, minThreshold: 40, supplier: "EnerVolt Global", leadDays: 7, status: "IN STOCK" },
    { sku: "SKU-6604", name: "Thermal Interface Paste (50g Tube)", bin: "AISLE-02 • BAY-A3", onHand: 14, minThreshold: 30, supplier: "CryoLogic Materials", leadDays: 4, status: "CRITICAL REORDER" }
  ];

  const filtered = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterLowStock ? item.onHand <= item.minThreshold : true;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className={`relative min-h-screen bg-[#0d1017] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="inventory" isStandalone={isStandalone} />
      <div id="hero">
      {/* Inventory Header */}
      <header className="border-b border-slate-800 bg-[#161b26] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Boxes className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              OMNI-WAREHOUSE WMS // INVENTORY MATRIX
            </h1>
            <p className="text-[10px] text-slate-400">FULFILLMENT HUB 04 • 14,800 ACTIVE SKUS</p>
          </div>
        </div>

        <button className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase rounded transition-all flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5" />
          <span>NEW STOCK RECEIPT</span>
        </button>
      </header>

      {/* Main Inventory Stage */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Search and Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search SKU code, component description, bin location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#161b26] border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            onClick={() => setFilterLowStock(!filterLowStock)}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase transition-all flex items-center space-x-2 ${
              filterLowStock ? "bg-amber-500 text-black" : "bg-[#161b26] border border-slate-800 text-slate-300 hover:border-slate-700"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>LOW STOCK ONLY</span>
          </button>
        </div>

        {/* Inventory SKUs Table */}
        <section className="border border-slate-800 bg-[#161b26] rounded-xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center text-xs text-slate-400">
            <span>SKU REGISTRY ({filtered.length} SKUs Listed)</span>
            <span>AUTO-SYNC EVERY 5 MIN</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500 bg-slate-900/40">
                  <th className="p-3.5">SKU / ITEM</th>
                  <th className="p-3.5">BIN LOCATION</th>
                  <th className="p-3.5">ON HAND</th>
                  <th className="p-3.5">MIN THRESHOLD</th>
                  <th className="p-3.5">LEAD TIME</th>
                  <th className="p-3.5">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map((item) => (
                  <tr key={item.sku} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-3.5">
                      <div className="font-bold text-white">{item.name}</div>
                      <div className="text-[10px] text-amber-400">{item.sku}</div>
                    </td>
                    <td className="p-3.5 text-slate-400">{item.bin}</td>
                    <td className="p-3.5 font-bold text-white">{item.onHand.toLocaleString()} units</td>
                    <td className="p-3.5 text-slate-400">{item.minThreshold.toLocaleString()} units</td>
                    <td className="p-3.5 text-slate-400">{item.leadDays} Days</td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.status === "IN STOCK" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" :
                        item.status === "LOW STOCK" ? "bg-amber-950 text-amber-400 border border-amber-800" :
                        "bg-red-950 text-red-400 border border-red-800"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="inventory" footerNote={"© 2026 OMNI-WAREHOUSE AUTOMATED WMS // RFID ASSET TRACKING SYSTEM"} />
    </div>
  );
};
