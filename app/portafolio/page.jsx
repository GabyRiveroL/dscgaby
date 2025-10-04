'use client';
import { trackClick } from "../../lib/track";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import data from "../../data/portfolio.json";
import { useState, useMemo } from "react";

export const metadata = {
  title: "Portafolio | COMPUSOL",
  description: "Ejemplos de trabajos: impresión, sublimación, fotografía, invitaciones, desarrollo web y apps.",
};

export default function PortafolioPage() {
  const [filter, setFilter] = useState("Todo");
  const categories = ["Todo", ...data.categories];
  const items = useMemo(() => {
    if (filter === "Todo") return data.items;
    return data.items.filter(i => i.category === filter);
  }, [filter]);

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Portafolio</h1>
          <p className="mt-4 text-gray-600 max-w-2xl">Explora nuestros trabajos por categoría. Si algo te gusta, pídelo tal cual o con cambios.</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((c) => (
              <button key={c} onClick={() => setFilter(c)} className={`rounded-full border px-4 py-2 text-sm ${filter===c ? 'bg-[#0A3D91] text-white' : 'bg-white text-gray-700'} hover:shadow`}>
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((it) => (
              <div key={it.title} className="rounded-2xl overflow-hidden shadow" onClick={() => trackClick("select_item", { item_id: it.title, item_name: it.title, item_category: it.category })}>
                <img src={it.img} alt={it.title} className="w-full h-60 object-cover" />
                <div className="p-4">
                  <div className="font-semibold">{it.title}</div>
                  <div className="text-xs text-gray-500">{it.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
