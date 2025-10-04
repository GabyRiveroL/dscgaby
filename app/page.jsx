import { trackClick } from "../../lib/track";
import { waLink } from "../../lib/wa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import QuoteForm from "../components/QuoteForm";
import ServiceCard from "../components/ServiceCard";

export default function Page() {
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img src="/logo-compusol.svg" alt="Logo COMPUSOL" className="w-72 max-w-full" />
            <h1 className="mt-6 text-3xl md:text-5xl font-extrabold tracking-tight">Soporte técnico, impresión profesional y desarrollo digital</h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl">
              Desde 2001 resolvemos con precisión: mantenimiento (presencial y remoto), impresión en pequeño y gran formato, sublimación,
              fotografía, invitaciones 2D/3D, <span className="font-semibold">desarrollo web y apps</span>, asesoría y correcciones a distancia.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-gray-600">
              <span>✅ 24 años de experiencia</span>
              <span>🛡️ Garantía por escrito</span>
              <span>⏱️ Respuesta inmediata</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="{waLink({ text: "$1", campaign: "home-hero" })}" className="btn-primary" onClick={() => trackClick("cta_cotizar_now", { where: "hero" })}>Cotizar ahora →</a>
              <a href="tel:+529541580037" className="btn-secondary">Llamar</a>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="/hero.jpg" alt="Producción y soporte técnico COMPUSOL" className="w-full h-[320px] md:h-[460px] object-cover" />
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="section bg-gradient-to-b from-white to-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Servicios</h2>
              <p className="mt-2 text-gray-600 max-w-2xl">Todo lo que necesitas en un solo lugar, con respuesta inmediata y resultados medibles.</p>
            </div>
            <a href="{waLink({ text: "$1", campaign: "home-hero" })}" className="btn-primary" onClick={() => trackClick("cta_asesor", { where: "servicios" })}>Habla con un asesor</a>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              ["Mantenimiento y reparación","Computadoras, laptops, impresoras y periféricos. Preventivo y correctivo, presencial o remoto."],
              ["Impresión y gran formato","Tarjetas, flyers, lonas, vinil, pósters, planos y fotografía de alta resolución."],
              ["Sublimación y personalizados","Tazas, playeras, termos, cojines y reconocimientos en aluminio desde 1 pieza."],
              ["Fotografía y recuerdos","Panorámicas para clausuras, restauración y cuadros en acrílico para homenajes."],
              ["Tesis y académico","Asesoría, revisión, normas, diagramación, engargolado y empastado profesional."],
              ["Desarrollo web","Sitios modernos, rápidos y optimizados para SEO: institucionales, portafolios y tiendas."],
              ["Apps a la medida","Aplicaciones web/móviles para pedidos, agendas, catálogos, cotizadores y paneles."],
              ["Asesoría remota","Videollamada para dudas técnicas, preparación de archivos y planeación digital."],
              ["Mantenimiento correctivo remoto","Conexión segura, diagnóstico y corrección de fallas de software, drivers y rendimiento."],
            ].map(([title, desc]) => (
              <ServiceCard key={title} title={title} desc={desc} />
            ))}
          </div>
        </div>
      </section>

      {/* PORTAFOLIO */}
      <section id="portafolio" className="section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Portafolio</h2>
              <p className="mt-2 text-gray-600 max-w-2xl">Una muestra de lo que hacemos. Pide ejemplos específicos por WhatsApp.</p>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              "Lona para evento",
              "Invitación 3D",
              "Sublimación en taza",
              "Sitio web institucional",
              "App de pedidos",
              "Panorámica de clausura"
            ].map((label, i) => (
              <div key={label} className="rounded-2xl overflow-hidden shadow">
                <img src={`/portfolio-${i+1}.jpg`} alt={label} className="w-full h-60 object-cover"/>
                <div className="p-4"><div className="font-semibold">{label}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteForm />

      {/* NOSOTROS */}
      <section id="nosotros" className="section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">24 años resolviendo con precisión</h2>
            <p className="mt-4 text-gray-600">
              Nacimos en 2001 para ofrecer servicio técnico confiable y producción gráfica de alta calidad en la Costa Chica.
              Creemos en la atención cercana, el trabajo bien hecho y cumplir los tiempos pactados.
            </p>
            <ul className="mt-4 space-y-2 text-gray-700 text-sm">
              <li>✔️ Diagnóstico claro y garantía por escrito</li>
              <li>✔️ Pruebas de color y revisión final antes de producir</li>
              <li>✔️ Seguimiento 72 h sin costo para el mismo incidente remoto</li>
            </ul>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="/workshop.jpg" alt="Taller y equipo COMPUSOL" className="w-full h-[360px] object-cover" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section bg-[#f8fafc]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Preguntas frecuentes</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[
              ["¿Ofrecen servicio a domicilio?","Sí, en la zona de Santiago Pinotepa Nacional y alrededores."],
              ["¿Imprimen urgente?","Sí. Escríbenos por WhatsApp para priorizar tu pedido y programar entrega."],
              ["¿Qué puedo resolver en remoto?","Rendimiento lento, errores de impresión, drivers, limpieza de malware, ofimática y copias de seguridad."],
              ["¿Desarrollan tiendas en línea?","Sí, configuramos catálogo, carrito y pasarela de pago según tu necesidad."],
            ].map(([q,a]) => (
              <div key={q} className="rounded-2xl bg-white p-6 border shadow-sm">
                <div className="font-semibold">{q}</div>
                <p className="mt-2 text-gray-600 text-sm">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
