import { trackClick } from "../../lib/track";
import { waLink } from "../../lib/wa";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Contacto | COMPUSOL",
  description: "WhatsApp, correo, dirección y horarios de COMPUSOL en Santiago Pinotepa Nacional, Oaxaca.",
};

export default function ContactoPage() {
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Contacto</h1>
          <p className="mt-4 text-gray-600 max-w-2xl">Escríbenos por WhatsApp o ven a visitarnos. ¡Te atendemos con gusto!</p>

          <div className="mt-8 grid md:grid-cols-2 gap-6 items-start">
            <div className="rounded-3xl overflow-hidden shadow">
              <iframe
                title="Mapa COMPUSOL"
                src="https://www.google.com/maps?q=Calle%206a.%20Norte%20S%2FN%20Colonia%20Las%20Flores%20II%2C%20Santiago%20Pinotepa%20Nacional%2C%20Oaxaca%2071602&output=embed"
                className="w-full h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="font-semibold">Datos de contacto</div>
              <ul className="mt-2 text-sm text-gray-700 space-y-2">
                <li>📞 <a className="hover:underline" onClick={() => trackClick("tel_click", { where: "contacto" })} href="tel:+529541580037">+52 954 158 0037</a></li>
                <li>✉️ <a className="hover:underline" onClick={() => trackClick("mailto_click", { where: "contacto" })} href="mailto:contacto@compusol.mx">contacto@compusol.mx</a></li>
                <li>📍 Calle 6a. Norte S/N, Colonia Las Flores II, Santiago Pinotepa Nacional, Oaxaca, C.P. 71602</li>
              </ul>
              <div className="mt-6 font-semibold">Horarios</div>
              <ul className="mt-2 text-sm text-gray-700 space-y-1">
                <li>Lunes a Sábado: 9:00 – 19:00</li>
                <li>Domingo: cerrado (atención por WhatsApp en casos urgentes)</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a className="btn-primary" href="{waLink({ text: "$1", campaign: "contacto" })}">WhatsApp</a>
                <a className="btn-secondary" href="/#cotizar">Cotizar</a>
                <a className="btn-secondary" href="/agendar">Agendar asesoría</a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
