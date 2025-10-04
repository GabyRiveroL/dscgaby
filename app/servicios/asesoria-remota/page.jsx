import ServiceGA from "../../../components/ServiceGA";
import { trackClick } from "../../../lib/track";
import { waLink } from "../../../lib/wa";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const metadata = {
  title: "Asesoría remota | COMPUSOL",
  description: "Videollamada para dudas técnicas, elección de equipos, preparación de archivos y planeación digital.",
};

export default function ServicePage() {
  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Asesoría remota",
  "provider": {
    "@type": "LocalBusiness",
    "name": "COMPUSOL",
    "areaServed": "Santiago Pinotepa Nacional, Oaxaca"
  },
  "areaServed": "Santiago Pinotepa Nacional, Oaxaca",
  "serviceType": "Asesoría remota",
  "description": "Videollamada para dudas técnicas, elección de equipos, preparación de archivos y planeación digital."
};

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <ServiceGA id="asesoria-remota" name="Asesoria Remota" />
      <Header />
      <main className="section">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-500"><a href="/" className="hover:underline">Inicio</a> / <a href="/servicios" className="hover:underline">Servicios</a> / <span className="text-gray-700">Asesoría remota</span></nav>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">Asesoría remota</h1>
          <p className="mt-4 text-gray-600">Te acompañamos por videollamada para resolver dudas y elegir la mejor solución.</p>

          <section className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl overflow-hidden shadow"><img src="/hero.jpg" alt="Asesoría remota" className="w-full h-72 object-cover" /></div>
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="font-semibold">Incluye</div>
              <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Agenda de cita y enlace de conexión</li>
                <li>Análisis de tu caso y alternativas</li>
                <li>Minuta con pasos y recomendaciones</li>
              </ul>
              <div className="mt-4 font-semibold">Opcionales</div>
              <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Revisión de presupuestos/equipos</li>
                <li>Evaluación de archivos para impresión</li>
                <li>Plan de presencia digital (dominio/hosting)</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a onClick={() => trackClick("wa_click", { where: "auto" })} href={waLink(\1)} className="btn-primary">Cotizar por WhatsApp</a>
                <a href="/#cotizar" className="btn-secondary">Formulario</a>
              </div>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">Preguntas frecuentes</h2>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
[[FAQ]]
            </div>
          </section>
        </div>
      <div className="mt-6 flex flex-wrap gap-3">
                <a className="btn-primary" href={`/pagos?service=asesoria-remota&mode=anticipo`} onClick={() => typeof window !== 'undefined' && window.trackClick && window.trackClick('pay_click', { service: 'asesoria-remota', mode: 'anticipo' })}>Pagar anticipo</a>
                <a className="btn-secondary" href={`/pagos?service=asesoria-remota&mode=total`} onClick={() => typeof window !== 'undefined' && window.trackClick && window.trackClick('pay_click', { service: 'asesoria-remota', mode: 'total' })}>Pagar total</a>
              </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
