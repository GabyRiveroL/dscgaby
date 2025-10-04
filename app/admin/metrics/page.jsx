'use client';
import { useEffect, useState } from 'react';
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export default function MetricsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('ctr:'));
    const rows = keys.map(k => ({
      key: k.replace('ctr:', ''),
      count: parseInt(localStorage.getItem(k) || '0', 10),
      last: localStorage.getItem(`${k}:last`),
    })).sort((a,b) => b.count - a.count);
    setItems(rows);
  }, []);

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Métricas locales</h1>
          <p className="mt-4 text-gray-600">Estas métricas se guardan <strong>solo en tu navegador</strong> (localStorage), útiles para pruebas rápidas. Para datos reales, usa Plausible/Analytics.</p>
          <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-gray-500">
                  <tr>
                    <th className="py-2">Evento</th>
                    <th className="py-2">Conteo</th>
                    <th className="py-2">Último props</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((r) => (
                    <tr key={r.key} className="border-t">
                      <td className="py-2">{r.key}</td>
                      <td className="py-2">{r.count}</td>
                      <td className="py-2"><code className="text-xs">{r.last}</code></td>
                    </tr>
                  ))}
                  {items.length === 0 && (
                    <tr><td colSpan={3} className="py-4 text-gray-500">Sin datos aún. Haz clic en botones de WhatsApp, Cotizar o Correo para empezar a registrar.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
