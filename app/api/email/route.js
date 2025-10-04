import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      nombre = '(sin nombre)',
      email = '(sin correo)',
      servicio = '(sin servicio)',
      modalidad = '(sin modalidad)',
      urgencia = '(sin urgencia)',
      descripcion = '(sin descripción)',
    , captcha = '', captchaExpected = '', hp = '' } = body || {};

    // SMTP configuration from environment variables
    const host = process.env.SMTP_HOST;
    const port = parseInt(process.env.SMTP_PORT || '587', 10);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.CONTACT_TO || 'contacto@compusol.mx';
    const from = process.env.CONTACT_FROM || `COMPUSOL <${user || 'no-reply@compusol.mx'}>`;

    if (!host || !user || !pass) {
      return new Response(JSON.stringify({ ok: false, error: 'SMTP no configurado. Define SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS en variables de entorno.' }), { status: 500 });
    }

    if (hp) {
      return new Response(JSON.stringify({ ok: false, error: 'Bloqueado por honeypot.' }), { status: 400 });
    }
    if (String(captcha).trim() !== String(captchaExpected)) {
      return new Response(JSON.stringify({ ok: false, error: 'Captcha inválido.' }), { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // true for 465, false for other ports
      auth: { user, pass },
    });

    const subject = `Nueva solicitud de cotización: ${servicio} (${urgencia})`;
    const text = [
      'Nueva solicitud desde COMPUSOL:',
      `Nombre: ${nombre}`,
      `Correo: ${email}`,
      `Servicio: ${servicio}`,
      `Modalidad: ${modalidad}`,
      `Urgencia: ${urgencia}`,
      'Descripción:',
      descripcion,
    ].join('\n');

    await transporter.sendMail({
      from,
      to,
      subject,
      text,
      replyTo: email !== '(sin correo)' ? email : undefined,
    });

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    console.error('Email error:', err);
    return new Response(JSON.stringify({ ok: false, error: err?.message || 'Error desconocido' }), { status: 500 });
  }
}
