// lib/consent.js
export function getConsent() {
  if (typeof window === 'undefined') return { analytics: false, set: false };
  try {
    const raw = localStorage.getItem('consent');
    if (!raw) return { analytics: false, set: false };
    const parsed = JSON.parse(raw);
    return { analytics: !!parsed.analytics, set: true };
  } catch { return { analytics: false, set: false }; }
}

export function setConsent(accepted) {
  if (typeof window === 'undefined') return;
  const value = { analytics: !!accepted };
  localStorage.setItem('consent', JSON.stringify(value));
  window.__consent = value;
  if (window.gtag) {
    window.gtag('consent', 'update', {
      analytics_storage: accepted ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
  if (!accepted) {
    // Disable Plausible calls if already loaded
    window.plausible = () => {};
  }
}
