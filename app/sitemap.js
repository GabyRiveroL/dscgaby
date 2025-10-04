export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://compusol.mx";
  const last = new Date().toISOString();

  const routes = [
    "",
    "/servicios",
    "/servicios/mantenimiento-reparacion",
    "/servicios/impresion-gran-formato",
    "/servicios/sublimacion-personalizados",
    "/servicios/fotografia-recuerdos",
    "/servicios/invitaciones-2d-3d-corte",
    "/servicios/tesis-academico",
    "/servicios/desarrollo-web",
    "/servicios/apps-medida",
    "/servicios/asesoria-remota",
    "/servicios/mantenimiento-correctivo-remoto",
    "/portafolio",
    "/blog",
  ];

  return routes.map((route) => ({
    url: base + route,
    lastModified: last,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.7,
  }));
}
