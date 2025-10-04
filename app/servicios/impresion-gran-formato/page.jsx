import ServiceGA from "../../../components/ServiceGA";
import { trackClick } from "../../../lib/track";
import { waLink } from "../../../lib/wa";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const metadata = {
  title: "Impresión y gran formato | COMPUSOL",
  description: "Impresión profesional: lonas, vinil, posters, tarjetas, flyers, planos y fotografía de alta resolución.",
};

export default function ServicePage() {
  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Impresión y gran formato",
  "provider": {
    "@type": "LocalBusiness",
    "name": "COMPUSOL",
    "areaServed": "Santiago Pinotepa Nacional, Oaxaca"
  },
  "areaServed": "Santiago Pinotepa Nacional, Oaxaca",
  "serviceType": "Impresión y gran formato",
  "description": "Impresión profesional: lonas, vinil, posters, tarjetas, flyers, planos y fotografía de alta resolución."
};

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <ServiceGA id="impresion-gran-formato" name="Impresion Gran Formato" />
      <Header />
      <main className="section">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-500"><a href="/" className="hover:underline">Inicio</a> / <a href="/servicios" className="hover:underline">Servicios</a> / <span className="text-gray-700">Impresión y gran formato</span></nav>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">Impresión y gran formato</h1>
          <p className="mt-4 text-gray-600">Producción cuidada de pequeño y gran formato con gestión de color y revisiones previas a producción.</p>

          <section className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl overflow-hidden shadow"><img src="/portfolio-1.jpg" alt="Impresión y gran formato" className="w-full h-72 object-cover" /></div>
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="font-semibold">Incluye</div>
              <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Revisión de archivo y pruebas de color</li>
                <li>Impresión de tarjetas, volantes, posters</li>
                <li>Lonas, vinil, microperforado y más</li>
              </ul>
              <div className="mt-4 font-semibold">Opcionales</div>
              <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Diseño desde cero</li>
                <li>Acabados: laminado, montaje, bastidores</li>
                <li>Instalación local</li>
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
                <a className="btn-primary" href={`/pagos?service=impresion-gran-formato&mode=anticipo`} onClick={() => typeof window !== 'undefined' && window.trackClick && window.trackClick('pay_click', { service: 'impresion-gran-formato', mode: 'anticipo' })}>Pagar anticipo</a>
                <a className="btn-secondary" href={`/pagos?service=impresion-gran-formato&mode=total`} onClick={() => typeof window !== 'undefined' && window.trackClick && window.trackClick('pay_click', { service: 'impresion-gran-formato', mode: 'total' })}>Pagar total</a>
              </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
