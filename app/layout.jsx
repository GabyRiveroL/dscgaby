export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://compusol.mx"),
  openGraph: {
    title: "COMPUSOL | Servicio técnico, impresión, desarrollo web y apps en Pinotepa",
    description: "Mantenimiento presencial y remoto, impresión gran formato, sublimación, invitaciones 2D/3D, fotografía, desarrollo de páginas web y apps, asesoría remota. Atención rápida en Santiago Pinotepa Nacional, Oaxaca.",
    url: "/",
    siteName: "COMPUSOL",
    locale: "es_MX",
    type: "website",
    images: ["/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@compusol",
    title: "COMPUSOL",
    description: "Soporte técnico, impresión y desarrollo digital.",
    images: ["/og.jpg"],
  },
  title: "COMPUSOL | Servicio técnico, impresión, desarrollo web y apps en Pinotepa",
  description:
    "Mantenimiento presencial y remoto, impresión gran formato, sublimación, invitaciones 2D/3D, fotografía, desarrollo de páginas web y apps, asesoría remota. Atención rápida en Santiago Pinotepa Nacional, Oaxaca.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon.png", type: "image/png" },
    ],
  },
};

import "./../styles/globals.css";

import GAListener from "../components/GAListener";\n\nimport ConsentBanner from "../components/ConsentBanner";\n\nimport './globals.css';
import brand from "../data/brand.json";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-white text-gray-900">\n      <ConsentBanner />\n      <GAListener />{children}</body>
    </html>
  );
}
