import { trackClick } from "../lib/track";
import { waLink } from "../lib/wa";
export default function Footer() {
  return (
    <footer id="contacto" className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <img src="/logo-horizontal.svg" alt="COMPUSOL" className="w-64 max-w-full" />
            <p className="mt-3 text-sm text-gray-600 max-w-sm">
              Soluciones asertivas, justo cuando las necesitas. Servicio técnico, impresión, sublimación, fotografía, invitaciones, desarrollo web y apps.
            </p>
          </div>
          <div className="text-sm text-gray-700 space-y-3">
            <div className="font-semibold">Contacto</div>
            <div>📞 <a onClick={() => trackClick("tel_click", { where: "footer" })} href="tel:+529541580037" className="hover:underline">+52 954 158 0037</a></div>
            <div>✉️ <a onClick={() => trackClick("mailto_click", { where: "contacto" })} href="mailto:contacto@compusol.mx" className="hover:underline">contacto@compusol.mx</a></div>
            <div>📍 Calle 6a. Norte S/N, Colonia Las Flores II, Santiago Pinotepa Nacional, Oaxaca, C.P. 71602</div>
          </div>
          <div className="text-sm text-gray-700 space-y-3">
            <div className="font-semibold">Acciones rápidas</div>
            <div className="flex flex-wrap gap-3">
              <a className="btn-primary" href="{waLink({ text: "$1", campaign: "footer" })}" onClick={() => trackClick("wa_click", { where: "footer_soporte" })}>WhatsApp Soporte</a>
              <a className="btn-secondary" href="#cotizar">Cotizar</a>
            </div>
          </div>
        </div>
        <div className="mt-10 text-xs text-gray-500">© {new Date().getFullYear()} COMPUSOL. Todos los derechos reservados.</div>
      </div>
    </footer>
  );
}
