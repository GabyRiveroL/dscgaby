# Guía de deploy a Vercel (COMPUSOL)

## Opción A) Importar el proyecto
1. Entra a https://vercel.com/new
2. Elige **Import Git Repository** (GitHub/GitLab/Bitbucket) o **Drag & Drop** la carpeta del proyecto.
3. Framework detectado: **Next.js** (App Router).

## Opción B) CLI (si usas tu PC)
```bash
npm i -g vercel
vercel login
vercel
# Para producción
vercel --prod
```

## Variables de entorno (Vercel → Project → Settings → Environment Variables)
Copia de `.env.example`:
- NEXT_PUBLIC_SITE_URL
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM
- NEXT_PUBLIC_GA_MEASUREMENT_ID, (opcional) NEXT_PUBLIC_PLAUSIBLE_DOMAIN
- GA_PROPERTY_ID, GA_SA_EMAIL, GA_SA_KEY

## Dominio y sitemap
- Añade tu dominio (ej. compusol.mx) en **Settings → Domains**.
- Verifica el dominio en **Search Console** y envía `/sitemap.xml`.
