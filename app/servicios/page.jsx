import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Servicios | COMPUSOL",
  description: "Todos los servicios de COMPUSOL: servicio técnico, impresión, sublimación, fotografía, invitaciones 2D/3D, desarrollo web y apps, asesoría y mantenimiento remoto.",
};

const services = [
  { slug: "mantenimiento-reparacion", title: "Mantenimiento y reparación", desc: "Computadoras, laptops, impresoras y periféricos. Preventivo y correctivo, presencial o remoto." },
  { slug: "impresion-gran-formato", title: "Impresión y gran formato", desc: "Tarjetas, flyers, lonas, vinil, pósters, planos y fotografía de alta resolución." },
  { slug: "sublimacion-personalizados", title: "Sublimación y personalizados", desc: "Tazas, playeras, termos, cojines y reconocimientos en aluminio desde 1 pieza." },
  { slug: "fotografia-recuerdos", title: "Fotografía y recuerdos", desc: "Panorámicas para clausuras, restauración y cuadros en acrílico para homenajes." },
  { slug: "invitaciones-2d-3d-corte", title: "Invitaciones 2D/3D y corte", desc: "Digitales y en papel, troquel, pop-up y corte láser." },
  { slug: "tesis-academico", title: "Tesis y académico", desc: "Asesoría, revisión, normas, diagramación, engargolado y empastado profesional." },
  { slug: "desarrollo-web", title: "Desarrollo web", desc: "Sitios modernos y optimizados para SEO: institucionales, portafolios y tiendas." },
  { slug: "apps-medida", title: "Apps a la medida", desc: "Aplicaciones web/móviles para pedidos, agendas, catálogos, cotizadores y paneles." },
  { slug: "asesoria-remota", title: "Asesoría remota", desc: "Videollamada para dudas técnicas, preparación de archivos y planeación digital." },
  { slug: "mantenimiento-correctivo-remoto", title: "Mantenimiento correctivo remoto", desc: "Conexión segura, diagnóstico y corrección de fallas de software y drivers." },
];

export default function ServiciosPage() {
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Servicios</h1>
          <p className="mt-4 text-gray-600 max-w-2xl">Elige un servicio para ver detalles, alcance y tiempos.</p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <Link key={s.slug} href={`/servicios/${s.slug}`} className="block rounded-2xl border bg-white p-6 shadow-sm hover:shadow-lg transition">
                <div className="font-semibold text-lg">{s.title}</div>
                <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
                <div className="mt-4 text-brand-blue text-sm font-semibold">Ver detalles →</div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
