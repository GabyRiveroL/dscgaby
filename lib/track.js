// Lightweight tracking + optional Plausible
const STANDARD_EVENT_MAP = {
  // clicks que equivalen a leads
  'wa_click': { name: 'generate_lead', map: (p) => ({ method: 'whatsapp', service: p?.servicio, campaign: p?.campaign || p?.where }) },
  'email_sent': { name: 'generate_lead', map: (p) => ({ method: 'email', service: p?.servicio }) },
  // contactos directos
  'mailto_click': { name: 'contact', map: (p) => ({ method: 'mailto', where: p?.where }) },
  'tel_click': { name: 'contact', map: (p) => ({ method: 'tel', where: p?.where }) },
  // agendar
  'schedule_click': { name: 'schedule', map: (p) => ({ method: 'google_calendar', duration: p?.duration }) },
  // búsqueda y selección
  'search': { name: 'search', map: (p) => ({ search_term: p?.search_term }) },
  'select_item': { name: 'select_item', map: (p) => ({ item_id: p?.item_id, item_name: p?.item_name, item_category: p?.item_category }) },
  // CTA promocional
  'cta_cotizar_now': { name: 'select_promotion', map: (p) => ({ promotion_name: 'hero_cta', location_id: p?.where }) },
  'cta_asesor': { name: 'select_promotion', map: (p) => ({ promotion_name: 'services_cta', location_id: p?.where }) },
  'pay_click': { name: 'add_payment_info', map: (p) => ({ payment_type: p?.method || 'link', value: p?.value, currency: p?.currency, service: p?.service || p?.servicio, mode: p?.mode }) },
};

export function trackClick(eventName, props = {}) {
  try {
    const allow = (typeof window !== 'undefined' && window.__consent && window.__consent.analytics) ? true : false;
    // Local counter (browser only)
    if (typeof window !== 'undefined') {
      const key = `ctr:${eventName}`;
      const current = parseInt(localStorage.getItem(key) || '0', 10);
      localStorage.setItem(key, String(current + 1));
      // Store last props for quick debug
      localStorage.setItem(`${key}:last`, JSON.stringify({ t: Date.now(), ...props }));
    }
    // Google Analytics 4 (if present)
    if (allow && typeof window !== 'undefined' && window.gtag) {
      try {
    const allow = (typeof window !== 'undefined' && window.__consent && window.__consent.analytics) ? true : false;
        // manda evento personalizado original
        window.gtag('event', eventName, props || {});
        // y si hay equivalente estándar, envíalo también
        const std = STANDARD_EVENT_MAP[eventName];
        if (std) {
          const mapped = std.map ? std.map(props || {}) : {};
          window.gtag('event', std.name, mapped);
        }
      } catch (e) {}
    }
    // Plausible (if present)
    if (allow && typeof window !== 'undefined' && window.plausible) {
      window.plausible(eventName, { props });
    }
  } catch (e) {
    // no-op
  }
}
