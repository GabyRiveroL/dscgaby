import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const metadata = {
  title: "Términos y Condiciones | COMPUSOL",
  description: "Condiciones de servicio y contratación de COMPUSOL en Santiago Pinotepa Nacional, Oaxaca.",
};

export default function TerminosPage() {
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Términos y Condiciones</h1>
          <p className="mt-3 text-sm text-gray-500">Última actualización: 04/10/2025</p>

          <p className="mt-6 text-gray-700">
            Bienvenido(a) a COMPUSOL (<strong>“nosotros”</strong>). Estos Términos regulan el uso de nuestro sitio web,
            nuestros servicios de mantenimiento preventivo/correctivo (presencial y remoto), impresión en pequeño y gran formato,
            sublimación, fotografía, invitaciones, desarrollo de páginas web y apps, asesoría de tesis y servicios afines.
            Al contratar o usar nuestros servicios aceptas íntegramente estos Términos.
          </p>

          <h2 className="mt-8 text-xl font-bold">1) Datos del proveedor</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Nombre comercial: <strong>COMPUSOL</strong></li>
            <li>Domicilio: Calle 6a. Norte S/N, Colonia Las Flores II, Santiago Pinotepa Nacional, Oaxaca, C.P. 71602</li>
            <li>Teléfono/WhatsApp: +52 954 158 0037</li>
            <li>Correo: contacto@compusol.mx</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">2) Alcance de los servicios</h2>
          <p className="mt-2 text-gray-700">
            Brindamos servicios de soporte técnico y soluciones gráficas/digitales. Los alcances específicos, tiempos de entrega,
            garantías y precios se detallarán en la cotización correspondiente. Las cotizaciones tienen una vigencia de 7 a 15 días,
            salvo indicación distinta.
          </p>

          <h2 className="mt-8 text-xl font-bold">3) Precios e impuestos</h2>
          <p className="mt-2 text-gray-700">
            Los precios se indican en pesos mexicanos (MXN). En su caso, podrán incluir impuestos aplicables (p.&nbsp;ej. IVA).
            Si requieres factura CFDI, deberás proporcionar datos fiscales completos antes del pago o conforme a los plazos del SAT.
          </p>

          <h2 className="mt-8 text-xl font-bold">4) Pagos</h2>
          <p className="mt-2 text-gray-700">
            Aceptamos pagos remotos mediante terceros (p.&nbsp;ej. Stripe: tarjeta/SPEI/OXXO; Mercado Pago; PayPal).
            En trabajos personalizados o de alto consumo de insumos, podremos solicitar <strong>anticipo no reembolsable</strong> y el resto a la entrega.
            Para pagos en efectivo por OXXO, la acreditación suele ocurrir el siguiente día hábil.
          </p>
          <p className="mt-2 text-gray-700">
            No iniciaremos trabajos urgentes hasta confirmar el pago acreditado. Algunas modalidades (p.&nbsp;ej. OXXO) no admiten reembolsos.
          </p>

          <h2 className="mt-8 text-xl font-bold">5) Entregables y aprobaciones</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li><strong>Impresión y sublimación:</strong> el cliente debe revisar y aprobar archivos (tamaño, sangrías, ortografía, colores aproximados). Reimpresiones por errores del archivo aprobado corren por cuenta del cliente.</li>
            <li><strong>Desarrollo web/apps:</strong> el trabajo se organiza por hitos; cada hito aprobado libera el pago correspondiente.</li>
            <li><strong>Fotografía/invitaciones:</strong> se entregan según especificaciones acordadas; cambios mayores pueden implicar costos adicionales.</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">6) Soporte técnico y limitaciones</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li><strong>Remoto:</strong> el éxito depende de la conectividad del cliente y el estado previo del equipo. No garantizamos recuperación total de datos ni reparación cuando existan daños físicos o condiciones preexistentes.</li>
            <li><strong>Respaldo:</strong> el cliente es responsable de respaldar su información antes del servicio; podremos ofrecer respaldo con costo adicional si procede.</li>
            <li><strong>Garantía:</strong> se limita al servicio prestado y por el plazo indicado en la cotización; no cubre daños derivados de mal uso, golpes, líquidos o fallas eléctricas.</li>
          </ul>

          <h2 className="mt-8 text-xl font-bold">7) Propiedad intelectual</h2>
          <p className="mt-2 text-gray-700">
            Los diseños, códigos y materiales creados por COMPUSOL podrán tener derechos reservados; salvo pacto distinto, al liquidar el proyecto se otorgan licencias de uso según lo convenido.
            El cliente declara que cuenta con derechos sobre los contenidos que nos entregue (textos, logos, fotografías) y nos exime de reclamaciones de terceros.
          </p>

          <h2 className="mt-8 text-xl font-bold">8) Cancelaciones y reembolsos</h2>
          <p className="mt-2 text-gray-700">
            Las condiciones particulares están en la <a className="underline" href="/legal/devoluciones">Política de Devoluciones y Anticipos</a>.
            En general, los trabajos personalizados una vez iniciados no son reembolsables; los anticipos cubren costos de materiales/tiempo ya invertidos.
          </p>

          <h2 className="mt-8 text-xl font-bold">9) Limitación de responsabilidad</h2>
          <p className="mt-2 text-gray-700">
            En la máxima medida permitida por la ley, nuestra responsabilidad total frente al cliente por cualquier reclamo se limita al monto efectivamente pagado por el servicio correspondiente.
            No respondemos por pérdidas indirectas, lucro cesante o datos perdidos cuando no haya respaldo previo del cliente.
          </p>

          <h2 className="mt-8 text-xl font-bold">10) Privacidad</h2>
          <p className="mt-2 text-gray-700">
            Tratamos datos personales conforme a la <a className="underline" href="/legal/privacidad">Política de Privacidad</a>.
            Implementamos un banner de consentimiento para analítica (GA4/Plausible). Puedes gestionar tu preferencia en cualquier momento.
          </p>

          <h2 className="mt-8 text-xl font-bold">11) Jurisdicción</h2>
          <p className="mt-2 text-gray-700">
            Estos Términos se interpretan conforme a las leyes aplicables en México. Cualquier disputa podrá someterse a los tribunales competentes del Estado de Oaxaca, salvo pacto distinto.
          </p>

          <div className="mt-8 p-4 rounded-2xl border bg-gray-50 text-sm text-gray-700">
            <strong>Aviso:</strong> Este documento es un borrador informativo y no constituye asesoría legal. Te sugerimos revisarlo con tu abogado(a) para adecuarlo a tus necesidades.
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
