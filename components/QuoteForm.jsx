'use client';
import payments from "../data/payments.json";
import { getPreferredLink } from "../lib/payment-utils";
import { trackClick } from "../lib/track";
import { waLink } from "../lib/wa";
import { useMemo, useState } from 'react';

export default function QuoteForm() {
  const [data, setData] = useState({
    nombre: '',
    email: '',
    servicio: 'Mantenimiento y reparación',
    modalidad: 'Presencial',
    urgencia: 'Normal',
    descripcion: '',
  });

  const [hp, setHp] = useState('');
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  useEffect(() => { setA(Math.ceil(Math.random()*4)+2); setB(Math.ceil(Math.random()*4)+2); }, []);

  const waText = useMemo(() => {
    const lines = [
      `Hola COMPUSOL, quiero una cotización:`,
      `Nombre: ${data.nombre || '(sin nombre)'}`,
      `Correo: ${data.email || '(sin correo)'}`,
      `Servicio: ${data.servicio}`,
      `Modalidad: ${data.modalidad}`,
      `Urgencia: ${data.urgencia}`,
      `Descripción: ${data.descripcion || '(agregar detalles)'}`,
    ];
    return lines.join('\n');
  }, [data]);

  function handleChange(e) {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
  }

  return (
    <section id="cotizar" className="section bg-gradient-to-b from-[#f8fafc] to-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Cotizador / Pedidos</h2>
          <p className="mt-2 text-gray-600">Describe tu necesidad y te contactamos con una propuesta y tiempos.</p>
        </div>

        <div className="mt-10 rounded-3xl border bg-white p-6 md:p-8 shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-medium">Nombre</label>
              <input name="nombre" value={data.nombre} onChange={handleChange} className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-blue" placeholder="Tu nombre" />
            </div>
            <div>
              <label className="text-sm font-medium">Correo</label>
              <input name="email" type="email" value={data.email} onChange={handleChange} className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-blue" placeholder="tucorreo@ejemplo.com" />
            </div>
            <div>
              <label className="text-sm font-medium">Servicio</label>
              <select name="servicio" value={data.servicio} onChange={handleChange} className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-blue">
                {[
                  "Mantenimiento y reparación",
                  "Impresión y gran formato",
                  "Sublimación y personalizados",
                  "Fotografía y recuerdos",
                  "Invitaciones 2D/3D y corte",
                  "Tesis y académico",
                  "Desarrollo web",
                  "Apps a la medida",
                  "Asesoría remota",
                  "Mantenimiento correctivo remoto",
                ].map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium">Modalidad</label>
                <select name="modalidad" value={data.modalidad} onChange={handleChange} className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-blue">
                  <option>Presencial</option>
                  <option>Remoto</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Urgencia</label>
                <select name="urgencia" value={data.urgencia} onChange={handleChange} className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-blue">
                  <option>Normal</option>
                  <option>Express</option>
                </select>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium">Descripción</label>
              <textarea name="descripcion" rows={5} value={data.descripcion} onChange={handleChange} className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-blue" placeholder="Cuéntanos detalles, medidas, cantidades, modelo de equipo, etc." />
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-5 items-end">
  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
    <div>
      <label className="text-sm font-medium">Pregunta anti‑spam</label>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-sm text-gray-600">¿Cuánto es</span>
        <span className="font-semibold">{a}</span>
        <span className="text-sm text-gray-600">+</span>
        <span className="font-semibold">{b}</span>
        <span className="text-sm text-gray-600">?</span>
      </div>
      <input name="captcha" onChange={(e)=>setData(d=>({...d, captcha:e.target.value}))} className="mt-2 w-40 rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-brand-blue" placeholder="Tu respuesta" />
    </div>
    <div className="hidden">
      <label>Empresa</label>
      <input value={hp} onChange={(e)=>setHp(e.target.value)} placeholder="No llenar" />
    </div>
  </div>
  <div className="flex flex-wrap items-center gap-3 justify-end">
            <a href={`https://wa.me/529541580037?text=${encodeURIComponent(waText)}`} target="_blank" className="btn-primary" onClick={() => trackClick("wa_click", { where: "cotizador", servicio: data.servicio })}>Enviar por WhatsApp</a>
            <div className="text-sm text-gray-500">Te enviaremos propuesta con tiempos y garantía.</div>
          </div>
                  <div className="mt-6 grid md:grid-cols-3 gap-5 items-end">
  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
    <div>
      <label className="text-sm font-medium">Pregunta anti‑spam</label>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-sm text-gray-600">¿Cuánto es</span>
        <span className="font-semibold">{a}</span>
        <span className="text-sm text-gray-600">+</span>
        <span className="font-semibold">{b}</span>
        <span className="text-sm text-gray-600">?</span>
      </div>
      <input name="captcha" onChange={(e)=>setData(d=>({...d, captcha:e.target.value}))} className="mt-2 w-40 rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-brand-blue" placeholder="Tu respuesta" />
    </div>
    <div className="hidden">
      <label>Empresa</label>
      <input value={hp} onChange={(e)=>setHp(e.target.value)} placeholder="No llenar" />
    </div>
  </div>
  <div className="flex flex-wrap items-center gap-3 justify-end">
            <a href={`https://wa.me/529541580037?text=${encodeURIComponent(waText)}`} target="_blank" className="btn-primary" onClick={() => trackClick("wa_click", { where: "cotizador", servicio: data.servicio })}>Enviar por WhatsApp</a>
            <button onClick={async () => {
              try {
                const res = await fetch('/api/email', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  if (hp) { alert('Por favor, deja el campo oculto vacío.'); return; }
                const expected = a + b;
                if (parseInt(data.captcha,10) !== expected) { alert('Respuesta anti‑spam incorrecta.'); return; }
                body: JSON.stringify({ ...data, captchaExpected: expected, hp }),
                });
                if (res.ok) {
                  trackClick('email_sent', { where: 'cotizador', servicio: data.servicio }); alert('¡Enviado por correo! Te responderemos pronto.');
                } else {
                  const j = await res.json().catch(()=>({}));
                  trackClick('email_failed', { where: 'cotizador' }); alert('No se pudo enviar por correo. ' + (j.error || 'Revisa la configuración SMTP.'));
                }
              } catch (e) {
                alert('Error de red al enviar el correo.');
              }
            }} className="btn-secondary">Enviar por correo</button>
            {(() => { const pref = getPreferredLink(payments, data.servicio?.toLowerCase().replaceAll(" ", "-"), "anticipo"); if (!pref) return null; return (<a className="btn-secondary" target="_blank" href={pref.url} onClick={() => (window.trackClick && window.trackClick("pay_click",{ where: "cotizador", method: pref.method, mode: "anticipo", servicio: data.servicio }))}>Pagar anticipo</a>); })()}
            <div className="text-sm text-gray-500">Te enviaremos propuesta con tiempos y garantía.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
