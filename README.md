# COMPUSOL – Next.js (App Router) Demo

Proyecto listo para desplegar en **Vercel** o ejecutar localmente.

## Requisitos
- Node.js 18+ (recomendado 20+)
- Cuenta gratuita en https://vercel.com (opcional para publicar)

## Ejecutar en local
```bash
npm install
npm run dev
# abre http://localhost:3000
```

## Desplegar en Vercel
1. Crea una cuenta en Vercel y entra a tu dashboard.
2. Crea un **Nuevo Proyecto** y sube estos archivos (o conéctalo a un repo).
3. Vercel detectará automáticamente Next.js; dale **Deploy**.
4. Cuando compres tu dominio (por ej. `compusol.mx`), asígnalo en **Settings → Domains**.

## ¿Dónde edito el contenido?
- **Hero/Servicios/FAQ**: `app/page.jsx`
- **Formulario a WhatsApp**: `components/QuoteForm.jsx` (cambia el número si es necesario).
- **Colores y estilos**: `styles/globals.css` (usa clases Tailwind).
- **Imágenes y logos**: carpeta `public/` (reemplaza por tus fotos reales).
- **SEO base**: `app/layout.jsx` (title/description y favicons).

## Estructura principal
```
compusol-nextjs/
├─ app/
│  ├─ layout.jsx
│  └─ page.jsx
├─ components/
│  ├─ Footer.jsx
│  ├─ Header.jsx
│  ├─ Logo.jsx
│  ├─ QuoteForm.jsx
│  └─ ServiceCard.jsx
├─ public/
│  ├─ logo-compusol.svg
│  ├─ logo-horizontal.svg
│  ├─ isotipo.svg
│  ├─ favicon.ico
│  ├─ favicon.png
│  ├─ hero.jpg
│  ├─ workshop.jpg
│  └─ portfolio-*.jpg
├─ styles/globals.css
├─ package.json
├─ tailwind.config.js
├─ postcss.config.js
├─ next.config.js
└─ README.md
```

## Siguientes mejoras sugeridas
- Rutas por servicio (ej. `/servicios/desarrollo-web`) para SEO local.
- Blog con artículos en Markdown y generación automática del **sitemap**.
- Portafolio con filtros (categorías) y carga desde JSON o CMS ligero (ej. Notion).

© 2025 COMPUSOL


## Páginas por servicio
- Índice: `/servicios`
- Páginas específicas: `/servicios/<slug>`
  - mantenimiento-reparacion
  - impresion-gran-formato
  - sublimacion-personalizados
  - fotografia-recuerdos
  - invitaciones-2d-3d-corte
  - tesis-academico
  - desarrollo-web
  - apps-medida
  - asesoria-remota
  - mantenimiento-correctivo-remoto


## Enviar por correo (SMTP)
Configura estas variables en Vercel (Project → Settings → Environment Variables):

- `SMTP_HOST` (por ejemplo: smtp.gmail.com o el de tu hosting)
- `SMTP_PORT` (587 recomendado, o 465 si usas SSL)
- `SMTP_USER` (usuario/correo SMTP)
- `SMTP_PASS` (contraseña o App Password)
- `CONTACT_TO` (correo receptor, por ejemplo `contacto@compusol.mx`)
- `CONTACT_FROM` (opcional, por ejemplo `COMPUSOL <contacto@compusol.mx>`)

La ruta `POST /api/email` enviará el correo con los datos del formulario.

## Agendar asesoría (Google Calendar)
Visita `/agendar` para abrir enlaces prellenados en Google Calendar (30 o 60 min). 
Elige fecha/hora dentro de Google Calendar y guarda el evento.


## Google Analytics 4 (GA4)
Para activar GA4:
1. Crea una propiedad en Google Analytics y copia el **Measurement ID** (formato `G-XXXXXXX`).
2. En Vercel → Project → Settings → **Environment Variables** agrega:
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID = G-XXXXXXX`
3. Despliega. El sitio enviará:
   - **page_view** en cada navegación (SPA) con `GAListener`.
   - Eventos desde `trackClick(...)` (por ejemplo: `wa_click`, `cta_cotizar_now`, `email_sent`, etc.).

> Puedes usar GA4 y Plausible a la vez; ambos reciben eventos desde `lib/track.js`.


## GA4: eventos estándar y conversiones
Este proyecto ya envía estos **eventos estándar** de Google Analytics 4:
- `page_view` (automático con `GAListener`)
- `view_item` (al abrir páginas de servicio)
- `search` (al usar /buscar, con `search_term`)
- `select_item` (al hacer clic en un trabajo del portafolio)
- `contact` (click en `tel:` o `mailto:`)
- `schedule` (clic en Agendar con Google Calendar)
- `generate_lead` (al enviar cotización por **correo** o abrir **WhatsApp**)

Además, mantiene eventos personalizados (ej. `wa_click`) y los **mapea automáticamente** a los estándar.

### Marcar conversiones en GA4
En tu propiedad GA4 → **Admin → Conversions** → “New conversion event”:
- Escribe **`generate_lead`** y guarda.
- (Opcional) marca también `schedule` o `contact` si quieres medir esas acciones como conversiones.


## Consent Mode (privacidad)
- Banner en `components/ConsentBanner.jsx` y utilidades en `lib/consent.js`.
- Clic en **Aceptar** otorga `analytics_storage: granted` a GA4 y habilita analítica.
- Clic en **Rechazar** mantiene todo deshabilitado; Plausible queda como no-op.

## Reporte mensual de leads (GA4)
- API: `GET /api/reports/monthly` → devuelve JSON con leads del **mes anterior**, agrupado por `service` (parámetro de evento).
- Admin: `/admin/report` muestra tabla simple con el resultado.

### Requisitos
1) En **GA4**, registra una **Custom dimension (Event scoped)** llamada `service` (Capitalización exacta).
2) Variables de entorno en Vercel:
   - `GA_PROPERTY_ID` → solo dígitos de la propiedad (ej. 123456789).
   - `GA_SA_EMAIL` → correo de la service account con acceso a GA4.
   - `GA_SA_KEY` → clave privada (PEM) de la service account (usa `\n` para saltos de línea).
3) Comparte la propiedad GA4 con la service account (Viewer).

> Opcional: programa una función/cron en Vercel para enviar el resumen por correo; puedo dejarte el endpoint si lo necesitas.


## Email mensual automático (cron en Vercel)
- Endpoint: `GET /api/reports/monthly/email` envía el **reporte de leads** del mes anterior al correo `CONTACT_TO` (puedes probar con `?to=otro@correo.com`).
- `vercel.json` incluye un **cron**: `"0 15 1 * *"` (1º de cada mes a las **15:00 UTC**, ~09:00 México). Ajusta si lo prefieres.
- Requiere variables de entorno de GA4 y SMTP (ver secciones anteriores).

Para probar manualmente en producción:
`https://TU-DOMINIO/api/reports/monthly/email?to=tu@correo.com`


## CSV y PDF del reporte
- Descarga: `/api/reports/monthly?format=csv` o `?format=pdf`
- Email con adjuntos: `GET /api/reports/monthly/email` (adjunta **CSV** y **PDF**)
- Requiere registrar también la **custom dimension (Event scoped)** `campaign` en GA4 para el resumen por campaña.



## Pagos remotos
- Configura tus enlaces en `data/payments.json`:
  - `methods`: activa/desactiva Stripe/MercadoPago/PayPal.
  - `links`: por `servicio` y `modalidad` (`anticipo` / `total`) o `diagnostico`.
- Página de pagos: `/pagos` (acepta `?service=slug&mode=anticipo|total`).
- Botones “Pagar anticipo / total” añadidos en cada página de servicio.
- El cotizador sugiere **Pagar anticipo** si existe link configurado.
- Seguimiento: evento `pay_click` (mapeado a GA4 **add_payment_info**).

**Sugerencia:** crea **Stripe Payment Links** por servicio/modo y pégalos en `payments.json`. Mantén Mercado Pago/PayPal como alternativas.
