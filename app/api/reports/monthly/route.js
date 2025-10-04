import { google } from 'googleapis';
import PDFDocument from 'pdfkit';

/**
 * Env:
 * - GA_PROPERTY_ID, GA_SA_EMAIL, GA_SA_KEY
 * Requires GA4 custom event dimensions: "service" y "campaign"
 * Query params:
 * - format=json (default) | csv | pdf
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const format = (searchParams.get('format') || 'json').toLowerCase();

    const propertyId = process.env.GA_PROPERTY_ID;
    const clientEmail = process.env.GA_SA_EMAIL;
    let privateKey = process.env.GA_SA_KEY;
    if (!propertyId || !clientEmail || !privateKey) {
      return new Response(JSON.stringify({ ok: false, error: 'Faltan GA_PROPERTY_ID / GA_SA_EMAIL / GA_SA_KEY' }), { status: 500 });
    }
    privateKey = privateKey.replace(/\\n/g, '\n');

    const jwt = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/analytics.readonly'],
    });
    const analyticsdata = google.analyticsdata({ version: 'v1beta', auth: jwt });

    // Rango: mes anterior (UTC)
    const now = new Date();
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
    const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
    const fmt = (d) => {
      const y = d.getUTCFullYear();
      const m = String(d.getUTCMonth() + 1).padStart(2, '0');
      const da = String(d.getUTCDate()).padStart(2, '0');
      return `${y}-${m}-${da}`;
    };

    // Helper to query a dimension
    async function queryBy(dimName) {
      const res = await analyticsdata.properties.runReport({
        property: `properties/${propertyId}`,
        requestBody: {
          dateRanges: [{ startDate: fmt(start), endDate: fmt(end) }],
          dimensions: [{ name: dimName }],
          metrics: [{ name: 'eventCount' }],
          dimensionFilter: {
            filter: { fieldName: 'eventName', stringFilter: { value: 'generate_lead' } }
          }
        }
      });
      const rows = res.data.rows || [];
      return rows.map(r => ({
        key: r.dimensionValues?.[0]?.value || '(sin valor)',
        leads: Number(r.metricValues?.[0]?.value || 0),
      }));
    }

    const byService = await queryBy('customEvent:service').catch(() => []);
    const byCampaign = await queryBy('customEvent:campaign').catch(() => []);
    const month = fmt(start).slice(0, 7);
    const total = [...byService, ...byCampaign].reduce((acc, r) => acc + (r.leads || 0), 0) / 2 || (byService.reduce((a,b)=>a+b.leads,0)); // evitar doble conteo

    if (format === 'csv') {
      const lines = [];
      lines.push(`Mes,${month}`);
      lines.push('---');
      lines.push('Por servicio');
      lines.push('Servicio,Leads');
      byService.forEach(r => lines.push(`"${r.key}",${r.leads}`));
      lines.push('');
      lines.push('Por campaña');
      lines.push('Campaña,Leads');
      byCampaign.forEach(r => lines.push(`"${r.key}",${r.leads}`));
      lines.push('');
      lines.push(`Total,${total}`);
      const csv = lines.join('\n');
      return new Response(csv, { status: 200, headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="reporte-${month}.csv"` } });
    }

    if (format === 'pdf') {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const chunks = [];
      doc.on('data', d => chunks.push(d));
      doc.on('end', () => {});

      doc.fillColor('#111').fontSize(20).text(`COMPUSOL — Reporte mensual de leads (${month})`);
      doc.moveDown(0.5).fontSize(12).fillColor('#444').text('Evento: generate_lead · GA4');
      doc.moveDown();

      doc.fontSize(14).fillColor('#111').text('Por servicio');
      doc.moveDown(0.5).fontSize(12).fillColor('#111');
      byService.forEach(r => {
        doc.text(`${r.key}`, { continued: true }).text(`  ·  ${r.leads}`, { align: 'right' });
      });
      doc.moveDown();

      doc.fontSize(14).fillColor('#111').text('Por campaña');
      doc.moveDown(0.5).fontSize(12).fillColor('#111');
      byCampaign.forEach(r => {
        doc.text(`${r.key}`, { continued: true }).text(`  ·  ${r.leads}`, { align: 'right' });
      });
      doc.moveDown();

      doc.fontSize(14).text(`Total aproximado: ${total}`);
      doc.end();

      const pdf = await new Promise((resolve) => {
        const b = [];
        doc.on('data', (d) => b.push(d));
        doc.on('end', () => resolve(Buffer.concat(b)));
      });

      return new Response(pdf, { status: 200, headers: { 'content-type': 'application/pdf', 'content-disposition': `attachment; filename="reporte-${month}.pdf"` } });
    }

    return new Response(JSON.stringify({ ok: true, month, total, byService, byCampaign }), { status: 200, headers: { 'content-type': 'application/json' } });
  } catch (err) {
    console.error('GA report error', err);
    return new Response(JSON.stringify({ ok: false, error: err?.message || 'Error' }), { status: 500 });
  }
}
