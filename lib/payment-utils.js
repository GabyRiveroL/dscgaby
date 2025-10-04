export function getPreferredLink(payments, service, mode) {
  if (!payments?.links) return null;
  // Prioridad: stripe -> mercadopago -> paypal
  const prefer = ['stripe','mercadopago','paypal'];
  if (service === 'diagnostico') {
    const entry = payments.links['diagnostico'] || {};
    for (const m of prefer) {
      if (entry[m]) return { url: entry[m], method: m };
    }
    return null;
  }
  const s = payments.links[service] || {};
  const bucket = s?.[mode] || {};
  for (const m of prefer) {
    if (bucket[m]) return { url: bucket[m], method: m };
  }
  return null;
}
