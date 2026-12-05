"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  ShoppingBag, 
  CreditCard, 
  Plus, 
  Minus, 
  Trash2, 
  Check, 
  Sparkles, 
  Receipt, 
  Tag,
  DollarSign,
  Coffee
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PosProps {
  isStandalone?: boolean;
}

export const ArtisanRetailPointOfSaleTerminalWebsite: React.FC<PosProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: "ITEM-01", name: "Pour-Over Gesha Coffee", price: 8.50, qty: 2 },
    { id: "ITEM-02", name: "Cardamom Pistachio Croissant", price: 6.00, qty: 1 }
  ]);
  const [activeCategory, setActiveCategory] = useState("beverages");
  const [tipRate, setTipRate] = useState(18);
  const [paymentDone, setPaymentDone] = useState(false);

  const menuItems = [
    { id: "ITEM-01", name: "Pour-Over Gesha Coffee", price: 8.50, category: "beverages" },
    { id: "ITEM-02", name: "Cardamom Pistachio Croissant", price: 6.00, category: "pastry" },
    { id: "ITEM-03", name: "Cold Brew Oat Latte", price: 6.50, category: "beverages" },
    { id: "ITEM-04", name: "Artisanal Sourdough Loaf", price: 9.00, category: "bakery" },
    { id: "ITEM-05", name: "Matcha Ceremonial Grade", price: 7.50, category: "beverages" },
    { id: "ITEM-06", name: "Pain au Chocolat Valrhona", price: 5.50, category: "pastry" }
  ];

  const addToCart = (item: { id: string; name: string; price: number }) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id: string) => {
    const existing = cart.find(c => c.id === id);
    if (existing && existing.qty > 1) {
      setCart(cart.map(c => c.id === id ? { ...c, qty: c.qty - 1 } : c));
    } else {
      setCart(cart.filter(c => c.id !== id));
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.08875;
  const tip = (subtotal * tipRate) / 100;
  const total = subtotal + tax + tip;

  return (
    <div className={`relative min-h-screen bg-[#14151a] text-neutral-100 font-sans select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="pos" isStandalone={isStandalone} />
      <div id="hero">
      {/* POS Top Bar */}
      <header className="border-b border-neutral-800 bg-[#1c1d24] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-emerald-500 text-black flex items-center justify-center font-bold">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              LUMEN // RETAIL POS TERMINAL
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono">STATION #02 • CLERK: MARA V.</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs font-mono text-neutral-400">
          <span className="flex items-center space-x-1 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>NFC TERMINAL READY</span>
          </span>
        </div>
      </header>

      {/* Main Split Stage */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Product Catalog Grid */}
        <section className="lg:col-span-7 space-y-4">
          {/* Category Tabs */}
          <div className="flex space-x-2 border-b border-neutral-800 pb-3">
            {[
              { id: "all", label: "ALL" },
              { id: "beverages", label: "COFFEE & TEA" },
              { id: "pastry", label: "PASTRIES" },
              { id: "bakery", label: "BAKERY" }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold font-mono uppercase transition-all ${
                  activeCategory === cat.id
                    ? "bg-emerald-500 text-black"
                    : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {menuItems
              .filter(i => activeCategory === "all" || i.category === activeCategory)
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => addToCart(item)}
                  className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:border-emerald-500 hover:bg-neutral-900 cursor-pointer transition-all flex flex-col justify-between min-h-[110px]"
                >
                  <span className="text-xs font-bold text-white leading-snug">{item.name}</span>
                  <div className="text-sm font-black font-mono text-emerald-400 mt-2">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Right: Cart & Register Ledger */}
        <section className="lg:col-span-5 border border-neutral-800 bg-[#1c1d24] rounded-2xl p-5 flex flex-col justify-between space-y-6 shadow-2xl">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <h3 className="text-sm font-bold uppercase text-white font-mono flex items-center space-x-2">
                <Receipt className="w-4 h-4 text-emerald-400" />
                <span>Current Ticket (#{cart.reduce((s, i) => s + i.qty, 0)} Items)</span>
              </h3>
              <button 
                onClick={() => setCart([])}
                className="text-[11px] font-mono text-red-400 hover:text-red-300"
              >
                CLEAR TICKET
              </button>
            </div>

            {/* Cart Items List */}
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1 text-xs">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-2.5 bg-neutral-900/80 rounded-lg border border-neutral-800/80">
                  <div className="space-y-0.5 max-w-[180px]">
                    <div className="font-bold text-white truncate">{item.name}</div>
                    <div className="text-[10px] text-neutral-400 font-mono">${item.price.toFixed(2)} ea</div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="w-6 h-6 rounded bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-bold w-4 text-center">{item.qty}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-6 h-6 rounded bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-bold text-emerald-400 w-14 text-right">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checkout & Tip Calculations */}
          <div className="space-y-4 pt-4 border-t border-neutral-800 font-mono text-xs">
            {/* Tipping Selector */}
            <div>
              <span className="text-[10px] text-neutral-400 uppercase mb-1.5 block">GRATUITY / TIP:</span>
              <div className={`grid gap-2 text-center ${isMobileView ? "grid-cols-1" : "grid-cols-4"}`}>
                {[15, 18, 20, 25].map(rate => (
                  <button
                    key={rate}
                    onClick={() => setTipRate(rate)}
                    className={`py-1.5 rounded text-xs font-bold transition-all ${
                      tipRate === rate ? "bg-emerald-500 text-black" : "bg-neutral-900 border border-neutral-800 text-neutral-300"
                    }`}
                  >
                    {rate}%
                  </button>
                ))}
              </div>
            </div>

            {/* Calculations */}
            <div className="space-y-1 text-neutral-400">
              <div className="flex justify-between"><span>SUBTOTAL:</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>TAX (8.875%):</span><span>${tax.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>TIP ({tipRate}%):</span><span>${tip.toFixed(2)}</span></div>
              <div className="flex justify-between text-base font-black text-white pt-2 border-t border-neutral-800">
                <span>TOTAL DUE:</span>
                <span className="text-emerald-400">${total.toFixed(2)}</span>
              </div>
            </div>

            {paymentDone ? (
              <div className="p-3 bg-emerald-950 border border-emerald-700 text-emerald-400 text-center font-bold rounded-xl flex items-center justify-center space-x-2">
                <Check className="w-4 h-4" />
                <span>PAYMENT APPROVED • RECEIPT PRINTED</span>
              </div>
            ) : (
              <button
                onClick={() => setPaymentDone(true)}
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>CHARGE ${total.toFixed(2)} (TAP / CHIP)</span>
              </button>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="pos" footerNote={"© 2026 LUMEN POS TERMINAL SUITE // EMV CONTACTLESS CERTIFIED"} />
    </div>
  );
};
