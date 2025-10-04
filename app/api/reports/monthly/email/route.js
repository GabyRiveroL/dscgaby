import { google } from 'googleapis';
import nodemailer from 'nodemailer';
import PDFDocument from 'pdfkit';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const overrideTo = searchParams.get('to') || '';

    // --- GA4 auth & query ---
    const propertyId = process.env.GA_PROPERTY_ID;
    const clientEmail = process.env.GA_SA_EMAIL;
    let privateKey = process.env.GA_SA_KEY;
    if (!propertyId || !clientEmail || !privateKey) {
      return new Response(JSON.stringify({ ok: false, error: 'Faltan GA_PROPERTY_ID / GA_SA_EMAIL / GA_SA_KEY' }), { status: 500 });
    }
    privateKey = privateKey.replace(/\\n/g, '\n');

    const jwt = new google.auth.JWT({ email: clientEmail, key: privateKey, scopes: ['https://www.googleapis.com/auth/analytics.readonly'] });
    const analyticsdata = google.analyticsdata({ version: 'v1beta', auth: jwt });

    const now = new Date();
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
    const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
    const fmt = (d) => `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`;

    async function queryBy(dimName) {
      const res = await analyticsdata.properties.runReport({
        property: `properties/${propertyId}`,
        requestBody: {
          dateRanges: [{ startDate: fmt(start), endDate: fmt(end) }],
          dimensions: [{ name: dimName }],
          metrics: [{ name: 'eventCount' }],
          dimensionFilter: { filter: { fieldName: 'eventName', stringFilter: { value: 'generate_lead' } } }
        }
      });
      const rows = res.data.rows || [];
      return rows.map(r => ({ key: r.dimensionValues?.[0]?.value || '(sin valor)', leads: Number(r.metricValues?.[0]?.value || 0) }));
    }

    const byService = await queryBy('customEvent:service').catch(() => []);
    const byCampaign = await queryBy('customEvent:campaign').catch(() => []);
    const month = fmt(start).slice(0,7);
    const total = byService.reduce((a,b)=>a+b.leads,0);

    // CSV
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

    // PDF
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const pdfBuf = await new Promise((resolve) => {
      const chunks = [];
      doc.on('data', (d) => chunks.push(d));
      doc.on('end', () => resolve(Buffer.concat(chunks)));

      doc.fillColor('#111').fontSize(20).text(`COMPUSOL — Reporte mensual de leads (${month})`);
      doc.moveDown(0.5).fontSize(12).fillColor('#444').text('Evento: generate_lead · GA4');
      doc.moveDown();

      doc.fontSize(14).fillColor('#111').text('Por servicio'); doc.moveDown(0.5).fontSize(12);
      byService.forEach(r => { doc.text(`${r.key}`, { continued: true }).text(`  ·  ${r.leads}`, { align: 'right' }); });
      doc.moveDown();

      doc.fontSize(14).fillColor('#111').text('Por campaña'); doc.moveDown(0.5).fontSize(12);
      byCampaign.forEach(r => { doc.text(`${r.key}`, { continued: true }).text(`  ·  ${r.leads}`, { align: 'right' }); });
      doc.moveDown();

      doc.fontSize(14).text(`Total: ${total}`);
      doc.end();
    });

    // --- SMTP ---
    const host = process.env.SMTP_HOST;
    const port = parseInt(process.env.SMTP_PORT || '587', 10);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = overrideTo || process.env.CONTACT_TO || 'contacto@compusol.mx';
    const from = process.env.CONTACT_FROM || `COMPUSOL Reportes <${user || 'no-reply@compusol.mx'}>`;
    if (!host || !user || !pass) {
      return new Response(JSON.stringify({ ok: false, error: 'SMTP no configurado (HOST/USER/PASS).' }), { status: 500 });
    }
    const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });

    const rowsHtml = byService.map(r => `<tr><td style="padding:8px;border-bottom:1px solid #eee">${r.key}</td><td style="padding:8px;border-bottom:1px solid #eee;text-align:right">${r.leads}</td></tr>`).join('') || '<tr><td colspan="2" style="padding:8px">Sin datos</td></tr>';
    const campHtml = byCampaign.map(r => `<tr><td style="padding:8px;border-bottom:1px solid #eee">${r.key}</td><td style="padding:8px;border-bottom:1px solid #eee;text-align:right">${r.leads}</td></tr>`).join('') || '<tr><td colspan="2" style="padding:8px">Sin datos</td></tr>';

    const base = process.env.NEXT_PUBLIC_SITE_URL || '';
    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#111">
        <h2 style="margin:0 0 10px">Reporte mensual de leads — ${month}</h2>
        <p>Evento <code>generate_lead</code> en GA4. Se adjunta CSV y PDF.</p>
        <h3 style="margin:16px 0 8px">Por servicio</h3>
        <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:560px">
          <thead><tr><th align="left" style="padding:8px;border-bottom:2px solid #333">Servicio</th><th align="right" style="padding:8px;border-bottom:2px solid #333">Leads</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <h3 style="margin:16px 0 8px">Por campaña</h3>
        <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:560px">
          <thead><tr><th align="left" style="padding:8px;border-bottom:2px solid #333">Campaña</th><th align="right" style="padding:8px;border-bottom:2px solid #333">Leads</th></tr></thead>
          <tbody>${campHtml}</tbody>
        </table>
        <p style="margin-top:16px">Panel: <a href="${base}/admin/report">${base}/admin/report</a></p>
      </div>
    `;

    await transporter.sendMail({
      from,
      to,
      subject: `COMPUSOL · Reporte mensual de leads (${month})`,
      html,
      attachments: [
        { filename: `reporte-${month}.csv`, content: csv, contentType: 'text/csv' },
        { filename: `reporte-${month}.pdf`, content: pdfBuf, contentType: 'application/pdf' }
      ]
    });

    return new Response(JSON.stringify({ ok: true, month, total, sent_to: to }), { status: 200, headers: { 'content-type': 'application/json' } });
  } catch (err) {
    console.error('Email report error', err);
    return new Response(JSON.stringify({ ok: false, error: err?.message || 'Error' }), { status: 500 });
  }
}
