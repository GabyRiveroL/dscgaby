import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const metadata = {
  title: "Política de Devoluciones y Anticipos | COMPUSOL",
  description: "Condiciones de cancelación, reimpresiones y tratamientos de anticipos.",
};

export default function DevolucionesPage() {
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Política de Devoluciones y Anticipos</h1>
          <p className="mt-3 text-sm text-gray-500">Última actualización: 04/10/2025</p>

          <h2 className="mt-8 text-xl font-bold">1) Anticipos</h2>
          <p className="mt-2 text-gray-700">
            En servicios personalizados (impresión, sublimación, invitaciones, desarrollo web/apps, fotografía) solicitamos <strong>anticipo no reembolsable</strong> para cubrir materiales y tiempo de preproducción.
            El porcentaje y calendario de pagos se especifican en la cotización.
          </p>

          <h2 className="mt-8 text-xl font-bold">2) Cancelaciones</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Si el trabajo <strong>no ha iniciado</strong>, el cliente puede cancelar sin cargo. Si ya recibió materiales/insumos, se descontarán del anticipo.</li>
            <li>Si el trabajo <strong>ya inició</strong>, el anticipo cubre los costos incurridos; los saldos podrán ajustarse según el avance.</li>
            <li>Pagos por <strong>OXXO</strong> (efectivo) generalmente <strong>no admiten reembolso</strong>. Recomendamos este método solo cuando estés seguro de proceder.</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">3) Reimpresiones y correcciones</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Si hay un <strong>error atribuible a COMPUSOL</strong> (por ejemplo, recorte/mancha defectuosa), realizaremos reimpresión/corrección sin costo o un ajuste acordado.</li>
            <li>Si el error proviene de <strong>archivos aprobados por el cliente</strong> (colores, tipografías, ortografía, resolución), la reimpresión tendrá costo.</li>
            <li>Ten en cuenta que puede existir <strong>variación de color</strong> entre pantalla y material impreso.</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">4) Servicios técnicos (presencial y remoto)</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>El diagnóstico y la primera intervención remota pueden tener un costo fijo. No garantizamos recuperación de datos ni reparación cuando existan daños físicos o condiciones previas.</li>
            <li>El cliente es responsable de respaldar su información antes del servicio; podemos ofrecer respaldo con costo adicional si procede.</li>
            <li>La garantía se limita al servicio prestado y por el periodo indicado en la cotización.</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">5) Devoluciones</h2>
          <p className="mt-2 text-gray-700">
            Por la naturaleza personalizada de muchos servicios, no aplican devoluciones una vez iniciado el trabajo.
            En materiales de catálogo sin personalización, aplican devoluciones solo si están sin uso y en su empaque original dentro de 7 días, salvo indicación distinta.
          </p>

          <h2 className="mt-8 text-xl font-bold">6) Tiempos de acreditación y comprobantes</h2>
          <p className="mt-2 text-gray-700">
            Los pagos por tarjeta/SPEI suelen acreditarse el mismo día; OXXO típicamente el <strong>siguiente día hábil</strong>.
            Conserva tu comprobante de pago y compártelo por WhatsApp o correo junto con tu número de pedido.
          </p>

          <h2 className="mt-8 text-xl font-bold">7) Contacto</h2>
          <p className="mt-2 text-gray-700">
            Para cualquier situación relacionada con cancelaciones, reimpresiones o garantías, contáctanos en <a className="underline" href="mailto:contacto@compusol.mx">contacto@compusol.mx</a> o al +52 954 158 0037.
          </p>

          <div className="mt-8 p-4 rounded-2xl border bg-gray-50 text-sm text-gray-700">
            <strong>Aviso:</strong> Esta política es un borrador general. Te sugerimos validarla con tu asesoría legal y adaptarla a cada línea de servicio.
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
