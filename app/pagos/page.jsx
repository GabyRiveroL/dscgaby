'use client';
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import payments from "../../data/payments.json";
import { getPreferredLink } from "../../lib/payment-utils";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { trackClick } from "../../lib/track";

export const metadata = {
  title: "Pagos | COMPUSOL",
  description: "Paga en línea por diagnóstico, anticipos o servicios completos. Métodos: tarjeta, SPEI, OXXO, Mercado Pago o PayPal.",
};

const SERVICES = [
  { slug: "diagnostico", name: "Diagnóstico remoto" },
  { slug: "mantenimiento-reparacion", name: "Mantenimiento / Reparación" },
  { slug: "impresion-gran-formato", name: "Impresión gran formato" },
  { slug: "sublimacion-personalizados", name: "Sublimación personalizados" },
  { slug: "desarrollo-web", name: "Desarrollo web" },
];

const MODES = [
  { key: "anticipo", label: "Anticipo" },
  { key: "total", label: "Total" },
];

export default function PagosPage() {
  const params = useSearchParams();
  const [service, setService] = useState("diagnostico");
  const [mode, setMode] = useState("anticipo");

  useEffect(() => {
    const s = params.get("service");
    const m = params.get("mode");
    if (s) setService(s);
    if (m) setMode(m);
  }, [params]);

  const methods = payments.methods;
  const pref = useMemo(() => getPreferredLink(payments, service, service === "diagnostico" ? null : mode), [service, mode]);

  const buttons = useMemo(() => {
    const out = [];
    function push(method, url) {
      if (!url) return;
      if (!methods[method]?.enabled) return;
      const label = methods[method]?.label || method;
      out.push({ method, url, label });
    }
    if (service === "diagnostico") {
      const entry = payments.links?.diagnostico || {};
      push("stripe", entry.stripe);
      push("mercadopago", entry.mercadopago);
      push("paypal", entry.paypal);
    } else {
      const entry = payments.links?.[service]?.[mode] || {};
      push("stripe", entry.stripe);
      push("mercadopago", entry.mercadopago);
      push("paypal", entry.paypal);
    }
    return out;
  }, [service, mode, methods]);

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Pagos</h1>
          <p className="mt-4 text-gray-600 max-w-2xl">Elige el servicio y modalidad. Te llevaremos al proveedor de pago correspondiente.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold">Servicio</label>
              <select value={service} onChange={(e)=>setService(e.target.value)} className="mt-2 w-full rounded-xl border px-4 py-3">
                {SERVICES.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </div>
            {service !== "diagnostico" && (
              <div>
                <label className="text-sm font-semibold">Modalidad</label>
                <select value={mode} onChange={(e)=>setMode(e.target.value)} className="mt-2 w-full rounded-xl border px-4 py-3">
                  {MODES.map(m => <option key={m.key} value={m.key}>{m.label}</option>)}
                </select>
              </div>
            )}
          </div>

          <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
            <div className="text-sm text-gray-500">Métodos disponibles</div>
            <div className="mt-3 flex flex-wrap gap-3">
              {buttons.length > 0 ? buttons.map(b => (
                <a key={b.method} className="btn-primary" href={b.url} target="_blank" onClick={() => trackClick('pay_click', { service, mode, method: b.method })}>
                  {b.label}
                </a>
              )) : <div className="text-sm text-gray-600">Aún no hay links configurados para esta combinación. <a className="underline" href="mailto:contacto@compusol.mx">Contáctanos</a>.</div>}
            </div>

            {pref?.method === 'stripe' && (
              <div className="mt-6 text-xs text-gray-500">
                Nota: Algunas opciones (por ejemplo, pagos en efectivo) pueden tardar en acreditarse. Para trabajos urgentes, prefiere tarjeta o transferencia.
              </div>
            )}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border p-4">
              <div className="font-semibold">Recomendaciones</div>
              <ul className="mt-2 text-sm text-gray-700 list-disc list-inside space-y-1">
                <li>Para urgencias, preferir tarjeta o transferencia.</li>
                <li>Guarda tu comprobante y comparte el número de pedido por WhatsApp.</li>
                <li>Para trabajos personalizados: solicita cotización y paga el anticipo.</li>
              </ul>
            </div>
            <div className="rounded-2xl border p-4">
              <div className="font-semibold">Ayuda</div>
              <div className="mt-2 text-sm text-gray-700">¿Tienes dudas? Escríbenos y te mandamos el link correcto.</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a className="btn-secondary" href="https://wa.me/529541580037?text=Hola%2C%20necesito%20ayuda%20con%20un%20pago.">WhatsApp</a>
                <a className="btn-secondary" href="mailto:contacto@compusol.mx">Correo</a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
