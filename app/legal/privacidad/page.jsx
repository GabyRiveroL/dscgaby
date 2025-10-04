import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const metadata = {
  title: "Política de Privacidad | COMPUSOL",
  description: "Aviso de privacidad y tratamiento de datos personales de COMPUSOL.",
};

export default function PrivacidadPage() {
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Política de Privacidad</h1>
          <p className="mt-3 text-sm text-gray-500">Última actualización: 04/10/2025</p>

          <p className="mt-6 text-gray-700">
            En COMPUSOL cuidamos tu información personal conforme a la legislación mexicana aplicable, incluyendo la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).
            Este aviso describe qué datos recabamos, con qué fines y cómo ejercer tus derechos ARCO (Acceso, Rectificación, Cancelación y Oposición).
          </p>

          <h2 className="mt-8 text-xl font-bold">1) Responsable y contacto</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Responsable: <strong>COMPUSOL</strong></li>
            <li>Domicilio: Calle 6a. Norte S/N, Col. Las Flores II, Santiago Pinotepa Nacional, Oaxaca, C.P. 71602</li>
            <li>Teléfono/WhatsApp: +52 954 158 0037</li>
            <li>Correo de contacto y ARCO: <a className="underline" href="mailto:contacto@compusol.mx">contacto@compusol.mx</a></li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">2) Datos que recabamos</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Identificación y contacto: nombre, correo, teléfono, domicilio (si aplica para facturación/envío).</li>
            <li>Datos de pago: procesados por terceros (Stripe, Mercado Pago, PayPal). No almacenamos datos completos de tarjeta.</li>
            <li>Contenido de proyecto: archivos, textos, imágenes que nos compartes para tu servicio.</li>
            <li>Datos técnicos: cookies y analítica (p.&nbsp;ej. páginas visitadas, eventos). Usamos GA4 y/o Plausible con consentimiento.</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">3) Finalidades</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Proveer y dar soporte a los servicios contratados.</li>
            <li>Facturación, cobranza y contabilidad.</li>
            <li>Atención al cliente y garantías.</li>
            <li>Mejora del sitio y métricas de uso (con tu consentimiento).</li>
            <li>Comunicación de avisos relevantes sobre tu servicio.</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">4) Base legal y consentimiento</h2>
          <p className="mt-2 text-gray-700">
            Tratamos datos necesarios para ejecutar el contrato/servicio solicitado y cumplir obligaciones legales (p.&nbsp;ej. fiscales).
            Para la analítica del sitio usamos tu consentimiento, que puedes aceptar o rechazar mediante nuestro banner.
          </p>

          <h2 className="mt-8 text-xl font-bold">5) Encargados y transferencias</h2>
          <p className="mt-2 text-gray-700">
            Trabajamos con proveedores que actúan como encargados de tratamiento (p.&nbsp;ej. hosting, correo SMTP, analítica, pasarelas de pago).
            Podrán ubicarse dentro o fuera de México. Adoptamos medidas razonables para proteger tu información.
          </p>

          <h2 className="mt-8 text-xl font-bold">6) Conservación y seguridad</h2>
          <p className="mt-2 text-gray-700">
            Conservamos los datos por el tiempo necesario para las finalidades indicadas y conforme a plazos legales (p.&nbsp;ej. facturación).
            Aplicamos medidas de seguridad administrativas y técnicas acordes al tipo de dato y el riesgo.
          </p>

          <h2 className="mt-8 text-xl font-bold">7) Derechos ARCO y revocación</h2>
          <p className="mt-2 text-gray-700">
            Puedes ejercer tus derechos ARCO o revocar tu consentimiento enviando un correo a <a className="underline" href="mailto:contacto@compusol.mx">contacto@compusol.mx</a>.
            Incluye tu nombre, medio de contacto y la solicitud específica. Responderemos conforme a los plazos de ley.
          </p>

          <h2 className="mt-8 text-xl font-bold">8) Cookies y analítica</h2>
          <p className="mt-2 text-gray-700">
            Usamos un banner de consentimiento. Si aceptas, activamos medición con Google Analytics 4 y/o Plausible para conocer uso del sitio (páginas, clics, conversiones).
            Puedes cambiar tu preferencia en cualquier momento. Consultar configuraciones del navegador para bloquear/eliminar cookies.
          </p>

          <h2 className="mt-8 text-xl font-bold">9) Actualizaciones</h2>
          <p className="mt-2 text-gray-700">
            Podemos actualizar este aviso para reflejar cambios en prácticas o normatividad. Publicaremos la fecha de última modificación.
          </p>

          <div className="mt-8 p-4 rounded-2xl border bg-gray-50 text-sm text-gray-700">
            <strong>Nota:</strong> Este aviso es un borrador de referencia. Sugiero revisarlo con asesoría legal para adecuarlo a tu operación.
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
