'use client';
import { useEffect, useState } from 'react';
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export default function AdminReportPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/reports/monthly');
        const j = await res.json();
        if (!res.ok) throw new Error(j.error || 'Error');
        setData(j);
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Reporte mensual de leads</h1>
          <p className="mt-3 text-gray-600">Agrupado por <code className="text-xs bg-gray-100 px-2 py-1 rounded">service</code> (parámetro de evento). Requiere registrar la dimensión personalizada en GA4.</p>
          {loading && <div className="mt-6 text-sm text-gray-500">Cargando…</div>}
          {err && <div className="mt-6 text-sm text-red-600">Error: {err}</div>}
          {data && (
            <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
              <div className="text-sm text-gray-500">Mes: {data.month}</div>
              <table className="w-full text-sm mt-3">
                <thead className="text-left text-gray-500">
                  <tr><th className="py-2">Servicio</th><th className="py-2">Leads</th></tr>
                </thead>
                <tbody>
                  {data.summary.map((r) => (
                    <tr key={r.service} className="border-t">
                      <td className="py-2">{r.service}</td>
                      <td className="py-2">{r.leads}</td>
                    </tr>
                  ))}
                  {data.summary.length === 0 && <tr><td colSpan={2} className="py-3 text-gray-500">Sin datos del mes pasado.</td></tr>}
                </tbody>
              </table>
            </div>
            {data && (
              <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
                <div className="font-semibold">Por campaña</div>
                <table className="w-full text-sm mt-3">
                  <thead className="text-left text-gray-500"><tr><th className="py-2">Campaña</th><th className="py-2">Leads</th></tr></thead>
                  <tbody>
                    {data.byCampaign && data.byCampaign.map((r) => (
                      <tr key={r.key} className="border-t">
                        <td className="py-2">{r.key}</td>
                        <td className="py-2">{r.leads}</td>
                      </tr>
                    ))}
                    {(!data.byCampaign || data.byCampaign.length === 0) && <tr><td colSpan={2} className="py-3 text-gray-500">Sin datos.</td></tr>}
                  </tbody>
                </table>
              </div>
            )}
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
