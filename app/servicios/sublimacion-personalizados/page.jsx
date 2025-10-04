import ServiceGA from "../../../components/ServiceGA";
import { trackClick } from "../../../lib/track";
import { waLink } from "../../../lib/wa";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const metadata = {
  title: "Sublimación y personalizados | COMPUSOL",
  description: "Tazas, playeras, termos, cojines y reconocimientos en aluminio, desde 1 pieza hasta tirajes.",
};

export default function ServicePage() {
  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Sublimación y personalizados",
  "provider": {
    "@type": "LocalBusiness",
    "name": "COMPUSOL",
    "areaServed": "Santiago Pinotepa Nacional, Oaxaca"
  },
  "areaServed": "Santiago Pinotepa Nacional, Oaxaca",
  "serviceType": "Sublimación y personalizados",
  "description": "Tazas, playeras, termos, cojines y reconocimientos en aluminio, desde 1 pieza hasta tirajes."
};

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <ServiceGA id="sublimacion-personalizados" name="Sublimacion Personalizados" />
      <Header />
      <main className="section">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-500"><a href="/" className="hover:underline">Inicio</a> / <a href="/servicios" className="hover:underline">Servicios</a> / <span className="text-gray-700">Sublimación y personalizados</span></nav>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">Sublimación y personalizados</h1>
          <p className="mt-4 text-gray-600">Personalizamos piezas únicas o tirajes con control de color y materiales de calidad.</p>

          <section className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl overflow-hidden shadow"><img src="/portfolio-3.jpg" alt="Sublimación y personalizados" className="w-full h-72 object-cover" /></div>
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="font-semibold">Incluye</div>
              <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Sublimación en tazas, playeras y textiles</li>
                <li>Reconocimientos en aluminio</li>
                <li>Prueba previa en miniatura cuando aplica</li>
              </ul>
              <div className="mt-4 font-semibold">Opcionales</div>
              <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Empaques de regalo</li>
                <li>Diseño personalizado</li>
                <li>Entregas programadas para eventos</li>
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
                <a className="btn-primary" href={`/pagos?service=sublimacion-personalizados&mode=anticipo`} onClick={() => typeof window !== 'undefined' && window.trackClick && window.trackClick('pay_click', { service: 'sublimacion-personalizados', mode: 'anticipo' })}>Pagar anticipo</a>
                <a className="btn-secondary" href={`/pagos?service=sublimacion-personalizados&mode=total`} onClick={() => typeof window !== 'undefined' && window.trackClick && window.trackClick('pay_click', { service: 'sublimacion-personalizados', mode: 'total' })}>Pagar total</a>
              </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
